package com.example.backend.parameter;

import com.example.backend.parameter.dto.ParameterRequest;
import com.example.backend.parameter.entity.Parameter;
import org.springframework.stereotype.Service;

@Service
public class ParameterService {

    private final ParameterRepository parameterRepository;

    public ParameterService(ParameterRepository parameterRepository) {
        this.parameterRepository = parameterRepository;
    }

    public void saveSettings(ParameterRequest request) {
        Parameter parameter = parameterRepository.findById(1)
                .orElseGet(Parameter::new);

        parameter.setLatitude(request.latitude());
        parameter.setLongitude(request.longitude());

        parameterRepository.save(parameter);
    }

    public Parameter getSettings() {
        return parameterRepository.findById(1)
                .orElseGet(Parameter::new);
    }
}