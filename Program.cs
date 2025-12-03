using Microsoft.ML;
using ML_2025.Models;
using ML_2025.Services;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddRazorPages();

var pastaModelos = Path.Combine(AppContext.BaseDirectory, "MLModels");
Directory.CreateDirectory(pastaModelos);

var modelPath = Path.Combine(pastaModelos, "model.zip");
if (!File.Exists(modelPath))
    ModelBuilder.Treinar(pastaModelos);

var mlContext = new MLContext();
var model = mlContext.Model.Load(modelPath, out _);
var engine = mlContext.Model.CreatePredictionEngine<SymptomData, DiseasePrediction>(model);

builder.Services.AddSingleton(engine);

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();
app.UseAuthorization();
app.MapRazorPages();

app.MapPost("/predict", (SymptomData input, PredictionEngine<SymptomData, DiseasePrediction> engine) =>
{
    var prediction = engine.Predict(input);
    return Results.Ok(prediction);
});

app.Run();