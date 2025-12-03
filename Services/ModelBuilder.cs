using Microsoft.ML;
using ML_2025.Models;

namespace ML_2025.Services
{
    public static class ModelBuilder
    {
        public static void Treinar(string pastaModelos)
        {
            var ml = new MLContext(seed: 1);

            var data = ml.Data.LoadFromTextFile<SymptomData>(
                Path.Combine(pastaModelos, "symptoms.csv"),
                hasHeader: true, separatorChar: ',');

            var split = ml.Data.TrainTestSplit(data, testFraction: 0.2, seed: 1);

            var pipeline = ml.Transforms.Conversion.MapValueToKey("Label", nameof(SymptomData.Disease))
                .Append(ml.Transforms.Text.FeaturizeText("Features", nameof(SymptomData.Text)))
                .Append(ml.MulticlassClassification.Trainers.SdcaMaximumEntropy("Label", "Features"))
                .Append(ml.Transforms.Conversion.MapKeyToValue("PredictedLabel", "PredictedLabel"));

            var model = pipeline.Fit(split.TrainSet);
            var caminhoModelo = Path.Combine(pastaModelos, "model.zip");
            ml.Model.Save(model, split.TrainSet.Schema, caminhoModelo);
        }
    }
}