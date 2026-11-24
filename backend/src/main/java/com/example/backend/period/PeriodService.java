package com.example.backend.period;

import com.example.backend.period.dto.PeriodRequest;
import com.example.backend.period.dto.PeriodResponse;
import com.example.backend.period.entity.Period;
import com.example.backend.scenario.ScenarioRepository;
import com.example.backend.scenario.entity.Scenario;
import com.example.backend.weather_application.WeatherApplicationService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class PeriodService {

    private final PeriodRepository periodRepository;
    private final ScenarioRepository scenarioRepository;
    private final WeatherApplicationService weatherApplicationService;

    public PeriodService(
            PeriodRepository periodRepository,
            ScenarioRepository scenarioRepository,
            WeatherApplicationService weatherApplicationService
    ) {
        this.periodRepository = periodRepository;
        this.scenarioRepository = scenarioRepository;
        this.weatherApplicationService = weatherApplicationService;
    }

    public List<PeriodResponse> getAllPeriods(Integer scenarioId, String username) {
        findAccessibleScenarioOrThrow(scenarioId, username);

        return periodRepository.findAllAccessibleByScenarioIdAndUsername(scenarioId, username)
                .stream()
                .map(this::toPeriodResponse)
                .toList();
    }

    public PeriodResponse getPeriodById(
            Integer scenarioId,
            Integer periodId,
            String username
    ) {
        findAccessibleScenarioOrThrow(scenarioId, username);

        return toPeriodResponse(periodRepository
                .findAccessibleByIdAndScenarioIdAndUsername(periodId, scenarioId, username)
                .orElseThrow(() -> periodNotFound(periodId)));
    }

    @Transactional
    public PeriodResponse createPeriod(
            Integer scenarioId,
            PeriodRequest request,
            String username
    ) {
        Scenario scenario = findOwnedScenarioOrThrow(scenarioId, username);
        Period period = new Period();
        period.setIdScenario(scenario);
        copyRequestToPeriod(request, period);

        Period savedPeriod = periodRepository.save(period);
        weatherApplicationService.synchronizeWeatherApplications(
                savedPeriod,
                request.weatherApplications()
        );
        return toPeriodResponse(savedPeriod);
    }

    @Transactional
    public PeriodResponse updatePeriod(
            Integer scenarioId,
            Integer periodId,
            PeriodRequest request,
            String username
    ) {
        findOwnedScenarioOrThrow(scenarioId, username);
        Period period = periodRepository
                .findOwnedByIdAndScenarioIdAndUsername(periodId, scenarioId, username)
                .orElseThrow(() -> periodNotFound(periodId));
        copyRequestToPeriod(request, period);

        Period savedPeriod = periodRepository.save(period);
        weatherApplicationService.synchronizeWeatherApplications(
                savedPeriod,
                request.weatherApplications()
        );
        return toPeriodResponse(savedPeriod);
    }

    @Transactional
    public void deletePeriod(
            Integer scenarioId,
            Integer periodId,
            String username
    ) {
        findOwnedScenarioOrThrow(scenarioId, username);
        Period period = periodRepository
                .findOwnedByIdAndScenarioIdAndUsername(periodId, scenarioId, username)
                .orElseThrow(() -> periodNotFound(periodId));
        periodRepository.delete(period);
    }

    private Scenario findAccessibleScenarioOrThrow(Integer scenarioId, String username) {
        return scenarioRepository.findAccessibleByIdAndUsername(scenarioId, username)
                .orElseThrow(() -> scenarioNotFound(scenarioId));
    }

    private Scenario findOwnedScenarioOrThrow(Integer scenarioId, String username) {
        return scenarioRepository.findOwnedByIdAndUsername(scenarioId, username)
                .orElseThrow(() -> scenarioNotFound(scenarioId));
    }

    private ResponseStatusException scenarioNotFound(Integer scenarioId) {
        return new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Scenario not found with id: " + scenarioId
        );
    }

    private ResponseStatusException periodNotFound(Integer periodId) {
        return new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Period not found with id: " + periodId
        );
    }

    private void copyRequestToPeriod(PeriodRequest request, Period period) {
        period.setDateEnd(request.dateEnd());
        period.setTemperature(request.temperature());
        period.setNbConnections(request.nbConnections());
    }

    private PeriodResponse toPeriodResponse(Period period) {
        return new PeriodResponse(
                period.getId(),
                period.getIdScenario().getId(),
                period.getDateEnd(),
                period.getTemperature(),
                period.getNbConnections(),
                weatherApplicationService.getWeatherApplicationsByPeriodId(period.getId())
        );
    }
}
