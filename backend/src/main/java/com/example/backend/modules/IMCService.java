package com.example.backend.modules;

import org.springframework.stereotype.Service;

@Service
public class IMCService {
    public double calcularIMC(double peso, double altura) {
        // Fórmula del IMC: peso (kg) / altura² (m²)
        double imc = peso / (altura * altura);

        // Redondear a 2 decimales
        return Math.round(imc * 100.0) / 100.0;
    }

    public String obtenerCategoria(double imc) {
        if (imc < 18.5) {
            return "Bajo peso";
        } else if (imc >= 18.5 && imc < 25) {
            return "Peso normal";
        } else if (imc >= 25 && imc < 30) {
            return "Sobrepeso";
        } else {
            return "Obesidad";
        }
    }
}
