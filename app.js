const axios = require("axios");
const cheerio = require("cheerio");

async function obtenerTemperatura() {
  try {
    const url = "https://weather.com/es-MX/tiempo/hoy/l/MXDF0132:1:MX";

    const { data } = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      }
    });

    const $ = cheerio.load(data);
    
    let temperatura = $("[data-testid='TemperatureValue']").first().text();
    let sensacionSucia = $("[data-testid*='FeelsLike']").first().text();
    let sensacionLimpia = sensacionSucia.replace(/Sensación térmica/g, "").trim();

    console.log("-----------------------------------------");
    if (temperatura) {
      console.log(`🌡️  La temperatura en Colima es: ${temperatura}`);
      
      if (sensacionLimpia) {
        console.log(`🧥 Sensación térmica: ${sensacionLimpia}`);
      } else {
        console.log("🧥 Sensación térmica: No disponible");
      }
    } else {
      console.log("🔍 No se pudo encontrar la información.");
    }
    console.log("-----------------------------------------");

  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

obtenerTemperatura();