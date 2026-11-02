package com.example.backend.parameter;

import com.example.backend.parameter.entity.Parameter;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ParameterRepository
        extends JpaRepository<@NonNull Parameter,@NonNull Integer> {

    Parameter findByUser_Id(Integer userId);
}