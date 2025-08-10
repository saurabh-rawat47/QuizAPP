package com.tony.questionService.service;


import com.tony.questionService.entity.Question;
import com.tony.questionService.entity.QuestionWrapper;
import com.tony.questionService.entity.Response;
import com.tony.questionService.repository.QuestionsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class QuestionService {

    @Autowired
    private QuestionsRepository questionsRepository;

    public List<Question> getAllQuestions() {
        return questionsRepository.findAll();
    }

    public List<Question> getByCategory(String text) {
        return questionsRepository.getByCategory(text);
    }

    public Question addQuestion(Question question) {
        return questionsRepository.save(question);
    }

    public void deleteById(Integer id) {
        questionsRepository.deleteById(id);
    }


    public List<Integer> getQuestionsForQuiz(String categoryName, Integer numQuestions) {
        List<Integer> questions = questionsRepository.findRandomQuestionsByCategory(categoryName, numQuestions);
        return questions;
    }

    public List<QuestionWrapper> getQuestionsFromId(List<Integer> questionIds) {
        List<QuestionWrapper> wrappers = new ArrayList<>();
        List<Question> questions = new ArrayList<>();
        for (Integer id : questionIds) {
            questions.add(questionsRepository.findById(id).get());
        }

        for (Question q : questions) {
            QuestionWrapper wrapper = new QuestionWrapper();
            wrapper.setId(q.getId());
            wrapper.setQuestionTitle(q.getQuestionTitle());
            wrapper.setOption1(q.getOption1());
            wrapper.setOption2(q.getOption2());
            wrapper.setOption3(q.getOption3());
            wrapper.setOption4(q.getOption4());
            wrappers.add(wrapper);
        }
        return wrappers;
    }

    public Integer getScore(List<Response> responses) {
        int right = 0;
        for (Response res : responses) {
            Question question = questionsRepository.findById(res.getId()).get();
            if (res.getResponse().equals(question.getAnswer())) {
                right++;
            }
        }
        return right;
    }
}
