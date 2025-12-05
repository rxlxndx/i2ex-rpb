package com.example.backend.modules;

import com.example.backend.utils.APIResponse;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/imc")
@CrossOrigin("*")
public class IMCController {
    private final IMCService imcService;

    public IMCController(IMCService imcService) {
        this.imcService = imcService;
    }

    @PostMapping
    public APIResponse<Double> calcularIMC(@RequestBody IMCRequest request) {
        double imc = imcService.calcularIMC(request.getPeso(), request.getAltura());
        String categoria = imcService.obtenerCategoria(imc);

        String mensaje = String.format("Tu IMC es %.2f (%s)", imc, categoria);

        return new APIResponse<>(true, mensaje, imc);
    }
}
