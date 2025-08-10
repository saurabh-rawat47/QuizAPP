package com.tony.quizService.service;


import com.tony.quizService.entity.QuestionWrapper;
import com.tony.quizService.entity.Quiz;
import com.tony.quizService.entity.Response;
import com.tony.quizService.feign.QuizInterface;
import com.tony.quizService.repository.QuizRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class QuizService {
    @Autowired
    private QuizRepository quizRepository;

    @Autowired
    private QuizInterface quizInterface;

    public void createQuiz(String categoryName, int numQuestions, String title) {

        List<Integer> questions = quizInterface.getQuestionsForQuiz(categoryName, numQuestions).getBody();
        Quiz quiz = new Quiz();
        quiz.setTitle(title);
        quiz.setQuestionIds(questions);
        quizRepository.save(quiz);

    }

    public List<QuestionWrapper> getQuizQuestions(Integer id) {
        Quiz quiz = quizRepository.findById(id).get();
        List<Integer> questionIds = quiz.getQuestionIds();
        List<QuestionWrapper> questionsFromId = quizInterface.getQuestionsFromId(questionIds);
        return questionsFromId;
    }

    public Integer submitQuiz(Integer id, List<Response> responses) {
        ResponseEntity<Integer> score = quizInterface.getScore(responses);
        return score;

    }
}
