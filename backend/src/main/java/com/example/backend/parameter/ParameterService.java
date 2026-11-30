package com.example.backend.parameter;

import com.example.backend.parameter.dto.ParameterRequest;
import com.example.backend.parameter.dto.ParameterResponse;
import com.example.backend.parameter.entity.Parameter;
import com.example.backend.user.UserRepository;
import com.example.backend.user.entity.User;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ParameterService {

    private final ParameterRepository parameterRepository;
    private final UserRepository userRepository;

    public ParameterService(
            ParameterRepository parameterRepository,
            UserRepository userRepository) {
        this.parameterRepository = parameterRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public ParameterResponse saveSettings(ParameterRequest request, String username) {

        User user = userRepository.findByName(username)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "User not found: " + username
                        ));

        Parameter parameter = parameterRepository.findByUser_Id(user.getId());

        parameter.setLatitude(request.latitude());
        parameter.setLongitude(request.longitude());
        parameter.setConnectionCost(request.connectionCost());
        parameter.setIdleConsumption(request.idle());

        parameterRepository.save(parameter);

        return toResponse(parameter);
    }

    @Transactional(readOnly = true)
    public ParameterResponse getSettings(String username) {

        User user = userRepository.findByName(username)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "User not found: " + username
                        ));

        Parameter parameter = parameterRepository.findByUser_Id(user.getId());

        return toResponse(parameter);
    }

    public ParameterResponse toResponse(Parameter parameter) {
        return new ParameterResponse(
                parameter.getLatitude(),
                parameter.getLongitude(),
                parameter.getConnectionCost(),
                parameter.getIdleConsumption()
        );
    }
}