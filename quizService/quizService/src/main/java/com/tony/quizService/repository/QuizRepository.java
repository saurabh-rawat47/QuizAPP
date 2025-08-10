package com.tony.quizService.repository;

import com.tony.quizService.entity.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface QuizRepository extends JpaRepository<com.tony.quizService.entity.Quiz,Integer> {
}
