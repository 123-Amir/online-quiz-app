import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

interface SubmissionAnswer {
  questionId: string;
  selectedOptionId: string;
}

interface QuestionResult {
  questionId: string;
  questionText: string;
  isCorrect: boolean;
  correctAnswerText: string;
  selectedAnswerText: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { 
        status: 405, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    );

    const { quizId, answers }: { quizId: string; answers: SubmissionAnswer[] } = await req.json();

    if (!quizId || !answers || !Array.isArray(answers)) {
      return new Response(
        JSON.stringify({ error: 'Invalid request data' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Fetch all questions with their correct answers
    const { data: questions, error: questionsError } = await supabaseClient
      .from('questions')
      .select(`
        id,
        question_text,
        options (
          id,
          option_text,
          is_correct
        )
      `)
      .eq('quiz_id', quizId);

    if (questionsError || !questions) {
      return new Response(
        JSON.stringify({ error: 'Failed to fetch questions' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Calculate score and prepare results
    let correctAnswers = 0;
    const results: QuestionResult[] = [];

    for (const question of questions) {
      const userAnswer = answers.find(a => a.questionId === question.id);
      const correctOption = question.options.find(opt => opt.is_correct);
      const selectedOption = question.options.find(opt => opt.id === userAnswer?.selectedOptionId);

      const isCorrect = userAnswer?.selectedOptionId === correctOption?.id;
      if (isCorrect) {
        correctAnswers++;
      }

      results.push({
        questionId: question.id,
        questionText: question.question_text,
        isCorrect,
        correctAnswerText: correctOption?.option_text || '',
        selectedAnswerText: selectedOption?.option_text || 'No answer selected'
      });
    }

    const totalQuestions = questions.length;
    const score = Math.round((correctAnswers / totalQuestions) * 100);

    return new Response(
      JSON.stringify({
        score,
        correctAnswers,
        totalQuestions,
        results
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});