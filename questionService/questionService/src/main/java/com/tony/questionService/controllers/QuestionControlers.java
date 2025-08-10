package com.tony.questionService.controllers;


import com.tony.questionService.entity.Question;
import com.tony.questionService.entity.QuestionWrapper;
import com.tony.questionService.entity.Response;
import com.tony.questionService.service.QuestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("question")
public class QuestionControlers {

    @Autowired
    private QuestionService questionService;

    @Autowired
    Environment environment;

    @GetMapping("allQuestions")
    public ResponseEntity<List<Question>> getAllQuestions() {
        try {
            List<Question> questions = questionService.getAllQuestions();
            return ResponseEntity.ok(questions);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(null);
        }
    }

    @GetMapping("category/{text}")
    public ResponseEntity<List<Question>> getByCategory(@PathVariable String text) {
        try {
            List<Question> category = questionService.getByCategory(text);
            return ResponseEntity.ok(category);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping("add-question")
    public ResponseEntity<Question> addQuestion(@RequestBody Question question) {
        questionService.addQuestion(question);
        return new ResponseEntity<>(question, HttpStatus.CREATED);

    }

    @DeleteMapping("remove/{id}")
    public ResponseEntity<?> deleteById(@PathVariable Integer id) {
        questionService.deleteById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @GetMapping("generate")
    public ResponseEntity<List<Integer>> getQuestionsForQuiz
            (@RequestParam String categoryName, @RequestParam Integer numQuestions) {
        List<Integer> questionsForQuiz = questionService.getQuestionsForQuiz(categoryName, numQuestions);
        return new ResponseEntity<>(questionsForQuiz, HttpStatus.OK);

    }

    @PostMapping("getQuestions")
    public ResponseEntity<List<QuestionWrapper>> getQuestionsFromId(@RequestBody List<Integer> questionIds) {
        System.out.println(environment.getProperty("local.server.port"));
        List<QuestionWrapper> questionsFromId = questionService.getQuestionsFromId(questionIds);
        return new ResponseEntity<>(questionsFromId, HttpStatus.OK);
    }

    @PostMapping("getScore")
    public ResponseEntity<Integer> getScore(@RequestBody List<Response> responses) {
        Integer score = questionService.getScore(responses);
        return new ResponseEntity<>(score, HttpStatus.OK);
    }
}
