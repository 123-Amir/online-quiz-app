import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

interface Question {
  id: string;
  question_text: string;
  question_order: number;
  options: {
    id: string;
    option_text: string;
    option_order: number;
  }[];
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? ''
    );

    const url = new URL(req.url);
    const quizId = url.searchParams.get('quizId') || '550e8400-e29b-41d4-a716-446655440000';

    // Fetch quiz details
    const { data: quiz, error: quizError } = await supabaseClient
      .from('quizzes')
      .select('*')
      .eq('id', quizId)
      .single();

    if (quizError || !quiz) {
      return new Response(
        JSON.stringify({ error: 'Quiz not found' }),
        { 
          status: 404, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Fetch questions with options (excluding correct answer info)
    const { data: questions, error: questionsError } = await supabaseClient
      .from('questions')
      .select(`
        id,
        question_text,
        question_order,
        options (
          id,
          option_text,
          option_order
        )
      `)
      .eq('quiz_id', quizId)
      .order('question_order');

    if (questionsError) {
      return new Response(
        JSON.stringify({ error: 'Failed to fetch questions' }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Sort options by order
    const sortedQuestions = questions?.map(question => ({
      ...question,
      options: question.options.sort((a, b) => a.option_order - b.option_order)
    })) || [];

    return new Response(
      JSON.stringify({
        quiz,
        questions: sortedQuestions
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