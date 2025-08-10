package com.tony.questionService.repository;

import com.tony.questionService.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionsRepository extends JpaRepository<Question, Integer> {
    public List<Question> getByCategory(String text);

    @Query(value = "SELECT q.id FROM question q Where q.category=:category ORDER BY RANDOM() LIMIT :numQ", nativeQuery =
            true)
    public List<Integer> findRandomQuestionsByCategory(String categoryName, Integer numQuestions);
}
