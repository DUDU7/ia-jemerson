using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.ML;
using ML_2025.Models;
using System.Linq;
using System.Collections.Generic;

public class IndexModel : PageModel
{
    private readonly PredictionEngine<SymptomData, DiseasePrediction> _predictionEngine;

    
    private readonly Dictionary<string, string> _diseaseLinks = new()
    {
        { "Dengue", "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/d/dengue" },
        { "Zika", "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/z/zika-virus" },
        { "Chikungunya", "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/c/chikungunya" },
        { "Febre Amarela", "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/f/febre-amarela" },
        { "Insolação", "https://bvsms.saude.gov.br/insolacao/" },
        { "Sindrome de chifre", "https://www.youtube.com/watch?v=RsQkFJ8Js-I&list=RDRsQkFJ8Js-I&start_radio=1" }, 
        { "Leptospirose", "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/l/leptospirose" },
        { "Hepatite A", "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/h/hepatite-a" },
        { "Gastroenterite", "https://www.hospitaloswaldocruz.org.br/doencas/gastroenterite" },
        { "Otite", "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/o/otite" },
        { "Conjuntivite", "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/c/conjuntivite" },
        { "Micoses", "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/m/micose" },
        { "Bicho geográfico", "https://www.tuasaude.com/bicho-geografico/" },
        { "Queimaduras solares", "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/q/queimaduras-solares" },
        { "Desidratação", "https://www.tuasaude.com/sintomas-de-desidratacao/" },
        { "Intoxicação alimentar", "https://avidaplena.com.br/gastro/intoxicacao-alimentar/#:~:text=A%20intoxica%C3%A7%C3%A3o%20alimentar%20%C3%A9%20uma,presentes%20em%20alimentos%20ou%20bebidas.&text=Na%20maioria%20das%20vezes%2C%20ela,repentina%20e%20dura%20pouco%20tempo." },
        { "Fitofotodermatose", "https://www.sbd.org.br/dermatologia/pele/doencas-e-problemas/fitofotodermatose/86/" }
    };

    
    private readonly Dictionary<string, string> _specialities = new()
    {
        { "Dengue", "Clínico Geral ou Infectologista" },
        { "Zika", "Clínico Geral ou Infectologista" },
        { "Chikungunya", "Clínico Geral, Reumatologista ou Infectologista" },
        { "Febre Amarela", "Infectologista ou Clínico Geral" },
        { "Insolacao", "Pronto Socorro (Emergência)" },
        { "Sindrome de chifre", "Barda Divina na esquina 10 (Urgente beba muito)" },
        { "Leptospirose", "Clínico Geral ou Infectologista" },
        { "Hepatite A", "Gastroenterologista ou Clínico Geral" },
        { "Gastroenterite", "Gastroenterologista ou Clínico Geral" },
        { "Otite", "Otorrinolaringologista ou Clínico Geral" },
        { "Conjuntivite", "Oftalmologista ou Clínico Geral" },
        { "Micoses", "Dermatologista" },
        { "Bicho geográfico", "Dermatologista ou Clínico Geral" },
        { "Queimaduras solares", "Dermatologista ou Pronto Socorro" },
        { "Desidratacao", "Clínico Geral ou Pronto Socorro" },
        { "Intoxicacao alimentar", "Gastroenterologista ou Pronto Socorro" },
        { "Fitofotodermatose", "Dermatologista" }
    };


    public IndexModel(PredictionEngine<SymptomData, DiseasePrediction> predictionEngine)
    {
        _predictionEngine = predictionEngine;
    }

    [BindProperty]
    public string InputText { get; set; }

    public DiseasePrediction PredictionResult { get; set; }

    public void OnGet() { }

    public IActionResult OnPost()
    {
        if (string.IsNullOrWhiteSpace(InputText))
            return Page();

        var inputData = new SymptomData { Text = InputText };
        PredictionResult = _predictionEngine.Predict(inputData);

        return Page();
    }

    
    public string GetSpecialist(string disease)
    {
        return _specialities.GetValueOrDefault(disease, "Clínico Geral");
    }

    
    public string GetDiseaseLink(string disease)
    {
        return _diseaseLinks.GetValueOrDefault(disease, "#");
    }

    public float GetConfidence(DiseasePrediction prediction)
    {
        var maxScore = prediction.Score.Max();
        var sumScores = prediction.Score.Sum();
        return maxScore / sumScores;
    }
}