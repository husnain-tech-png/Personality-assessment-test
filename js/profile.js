export function generateProfile(scores) {
  const { openness: o, conscientiousness: c, extraversion: e, agreeableness: a, stability: s } = scores;
  
  // Helper to categorize score
  const getLevel = (score) => {
    if (score > 60) return 'high';
    if (score < 40) return 'low';
    return 'mid';
  };

  const oL = getLevel(o);
  const cL = getLevel(c);
  const eL = getLevel(e);
  const aL = getLevel(a);
  const sL = getLevel(s);

  // 1. Overview
  let overview = 'Your overall profile suggests a highly unique combination of traits. ';
  if (oL === 'high' && cL === 'high') {
    overview += 'You appear to be both visionary and practical, capable of dreaming up big ideas and actually executing them. ';
  } else if (oL === 'high' && cL === 'low') {
    overview += 'You seem to be a highly creative and spontaneous individual who thrives in flexible, open-ended environments. ';
  } else if (oL === 'low' && cL === 'high') {
    overview += 'You present as a grounded, reliable individual who excels at managing practical realities and maintaining order. ';
  } else {
    overview += 'You likely balance a practical approach to life with a moderate appreciation for new ideas. ';
  }

  if (eL === 'high' && aL === 'high') {
    overview += 'Socially, you are likely warm, engaging, and deeply focused on building positive relationships. ';
  } else if (eL === 'low' && aL === 'high') {
    overview += 'While you may prefer quiet settings, your interactions are likely marked by genuine compassion and thoughtfulness. ';
  } else if (eL === 'high' && aL === 'low') {
    overview += 'You likely present as an assertive, dynamic leader who isn\'t afraid to challenge the consensus. ';
  } else if (eL === 'low' && aL === 'low') {
    overview += 'You may prefer to operate independently, relying on logic and self-sufficiency rather than social networks. ';
  }

  // 2. Core Tendencies
  let coreTendencies = '';
  if (sL === 'high') {
    coreTendencies += 'A defining feature of your profile is your emotional resilience. You likely act as a stabilizing force in your environment, maintaining perspective during challenges. ';
  } else if (sL === 'low') {
    coreTendencies += 'You may experience the world with intense emotional depth, making you highly attuned to risks and nuances that others miss, though this can sometimes be stressful. ';
  } else {
    coreTendencies += 'Emotionally, you tend to be balanced, responding appropriately to challenges without being easily overwhelmed. ';
  }
  
  if (cL === 'high') {
    coreTendencies += 'This is paired with a strong drive for achievement and order, suggesting you tackle goals methodically.';
  } else {
    coreTendencies += 'You tend to prefer a more adaptable, flexible approach to navigating daily life and long-term goals.';
  }

  // 3. Strengths
  const strengths = [];
  if (oL === 'high' && cL === 'high') strengths.push('Ability to innovate while maintaining structure and realistic planning');
  if (oL === 'high' && cL !== 'high') strengths.push('Exceptional outside-the-box thinking and adaptability to new paradigms');
  if (oL === 'low') strengths.push('Strong connection to practical realities and tried-and-true methods');
  
  if (eL === 'high' && aL === 'high') strengths.push('Natural talent for team-building and creating an inclusive atmosphere');
  if (eL === 'low' && cL === 'high') strengths.push('Capacity for intense, solitary focus on complex, detailed tasks');
  if (eL === 'high' && aL === 'low') strengths.push('Willingness to take charge and make difficult, unpopular decisions');
  if (aL === 'high') strengths.push('High empathy and ability to mediate conflicts effectively');
  
  if (sL === 'high') strengths.push('Steady composure under pressure that reassures others');
  if (sL === 'low') strengths.push('Deep emotional investment and passion for your values and work');

  // Fill in if we don't have enough
  if (strengths.length < 4) {
    if (cL === 'mid') strengths.push('Ability to balance structured planning with necessary flexibility');
    if (eL === 'mid') strengths.push('Versatility in handling both highly social and independent tasks');
  }

  // 4. Challenges
  const challenges = [];
  if (oL === 'high' && cL === 'low') challenges.push('May struggle to see creative projects through to final completion');
  if (oL === 'low' && cL === 'high') challenges.push('Could become overly rigid or resistant to necessary changes');
  
  if (eL === 'low' && aL === 'low') challenges.push('Might inadvertently isolate yourself from valuable support networks');
  if (eL === 'high' && aL === 'high') challenges.push('May find it difficult to deliver necessary criticism for fear of damaging relationships');
  
  if (sL === 'low' && cL === 'high') challenges.push('Tendency toward perfectionism that can lead to significant stress');
  if (sL === 'high' && aL === 'low') challenges.push('May appear overly detached or indifferent to others\' emotional concerns');

  if (challenges.length < 3) {
    challenges.push('Navigating the balance between your own priorities and external demands');
    challenges.push('Adapting communication styles to match those with vastly different personalities');
  }

  // 5. Social Style
  let socialStyle = '';
  if (eL === 'high' && aL === 'high') {
    socialStyle = 'Your social style is highly collaborative and warm. You likely thrive on social energy and actively work to ensure group harmony and inclusivity.';
  } else if (eL === 'high' && aL === 'low') {
    socialStyle = 'In social settings, you likely present as confident and direct. You enjoy engaging with others but may view interactions through a competitive or debate-oriented lens rather than focusing on harmony.';
  } else if (eL === 'low' && aL === 'high') {
    socialStyle = 'You likely have a gentle, unassuming social presence. While you may avoid the spotlight, you are probably deeply loyal and supportive in your close, one-on-one relationships.';
  } else if (eL === 'low' && aL === 'low') {
    socialStyle = 'You tend to be highly independent in your social interactions. You likely value privacy and directness, preferring to engage only when there is a clear purpose or shared intellectual interest.';
  } else {
    socialStyle = 'Your social style is adaptable. You can navigate group dynamics effectively while maintaining your own boundaries, engaging deeply when the situation calls for it.';
  }

  // 6. Communication Style
  let communicationStyle = '';
  if (oL === 'high' && eL === 'high') {
    communicationStyle = 'You probably communicate with enthusiasm and enjoy exploring complex, abstract ideas out loud with others. You may use metaphors frequently to illustrate your points.';
  } else if (oL === 'low' && eL === 'low') {
    communicationStyle = 'Your communication is likely literal, concise, and focused on practical matters. You probably prefer to think carefully before speaking and value efficiency in conversation.';
  } else if (aL === 'high') {
    communicationStyle = 'You tend to communicate diplomatically, carefully choosing your words to ensure others feel heard and respected, sometimes at the expense of your own assertiveness.';
  } else {
    communicationStyle = 'You likely communicate in a clear, functional manner, adjusting your level of detail and assertiveness based on the context and your audience.';
  }

  // 7. Decision Making
  let decisionMaking = '';
  if (cL === 'high' && sL === 'high') {
    decisionMaking = 'You approach decisions methodically and calmly. You are likely excellent at evaluating risks logically without being swayed by panic or sudden emotional impulses.';
  } else if (cL === 'low' && oL === 'high') {
    decisionMaking = 'Your decision-making may be highly intuitive and spontaneous. You likely prefer to keep your options open and trust your gut instinct when facing complex choices.';
  } else if (sL === 'low') {
    decisionMaking = 'You may agonize over decisions, carefully weighing every possible negative outcome. While this makes you thorough, it can also lead to decision fatigue or hesitation.';
  } else {
    decisionMaking = 'You tend to make decisions by balancing practical considerations with your intuitive sense of what will work best in the moment.';
  }

  // 8. Learning & Work Style
  let learningWorkStyle = '';
  if (cL === 'high' && oL === 'high') {
    learningWorkStyle = 'In learning and work, you are likely a strategic innovator. You can grasp complex, novel theories and also have the discipline to study them systematically or apply them in practice.';
  } else if (cL === 'high' && oL === 'low') {
    learningWorkStyle = 'You likely excel in structured learning environments and traditional organizational roles. You prefer clear guidelines, factual information, and predictable routines.';
  } else if (eL === 'low' && cL === 'low') {
    learningWorkStyle = 'You may prefer self-directed, flexible work environments where you can operate independently at your own pace, free from rigid oversight or constant meetings.';
  } else {
    learningWorkStyle = 'You adapt your work and learning style to the demands of the task, capable of focusing on details when necessary but preferring a degree of flexibility in how you achieve your goals.';
  }

  // 9. Growth Opportunities
  const growthOpportunities = [];
  if (sL === 'low') growthOpportunities.push('Develop targeted stress-management techniques to prevent burnout during difficult periods.');
  if (cL === 'low') growthOpportunities.push('Implement lightweight organizational systems to help manage deadlines without feeling overly constrained.');
  if (aL === 'low') growthOpportunities.push('Practice active listening and consciously acknowledge others\' contributions to build stronger alliances.');
  if (oL === 'low') growthOpportunities.push('Challenge yourself to occasionally try unconventional solutions to familiar problems.');
  if (eL === 'low') growthOpportunities.push('Find comfortable, low-pressure ways to network and share your ideas with wider audiences.');
  if (aL === 'high' && eL === 'low') growthOpportunities.push('Practice asserting your own needs, even if it causes temporary interpersonal friction.');
  if (cL === 'high' && oL === 'high') growthOpportunities.push('Ensure you don\'t become overly attached to complex plans; maintain the flexibility to pivot when necessary.');

  if (growthOpportunities.length < 4) {
    growthOpportunities.push('Seek out mentors who possess contrasting personality traits to broaden your perspective.');
    growthOpportunities.push('Periodically review how your natural tendencies align with your current career or educational goals.');
  }

  return {
    overview,
    coreTendencies,
    strengths,
    challenges,
    socialStyle,
    communicationStyle,
    decisionMaking,
    learningWorkStyle,
    growthOpportunities: growthOpportunities.slice(0, 5)
  };
}

export function generateRecommendations(scores) {
  const { openness: o, conscientiousness: c, extraversion: e, agreeableness: a, stability: s } = scores;
  
  const getLevel = (score) => {
    if (score > 60) return 'high';
    if (score < 40) return 'low';
    return 'mid';
  };

  const cL = getLevel(c);
  const eL = getLevel(e);
  const aL = getLevel(a);
  const sL = getLevel(s);
  const oL = getLevel(o);

  const communication = [];
  if (eL === 'low') {
    communication.push('Prepare key talking points before important meetings to reduce the pressure of thinking on your feet.');
    communication.push('Use asynchronous communication (like email or shared docs) for complex topics to give yourself time to process.');
  } else {
    communication.push('Practice the "wait 3 seconds" rule before responding to ensure quieter team members have space to speak.');
    communication.push('Make a conscious effort to summarize others\' points before jumping in with your own ideas.');
  }
  if (aL === 'low') {
    communication.push('Intentionally start constructive feedback with a positive observation to reduce defensiveness in others.');
  } else if (aL === 'high') {
    communication.push('Practice using definitive language ("I recommend we do X") rather than softening phrases ("Maybe we could try X").');
  }

  const workStudy = [];
  if (cL === 'high') {
    workStudy.push('Schedule intentional "unstructured" time to prevent burnout from constant productivity.');
    workStudy.push('When working with less structured colleagues, focus on aligning on final deadlines rather than intermediate processes.');
  } else {
    workStudy.push('Use the "Pomodoro technique" (25 minutes of focus, 5 minutes of rest) to build tolerance for sustained attention.');
    workStudy.push('Break large projects into micro-tasks that can be completed in under 30 minutes to maintain momentum.');
  }
  if (oL === 'high') {
    workStudy.push('Keep a "parking lot" document for new, distracting ideas so you can stay focused on current execution.');
  }

  const teamwork = [];
  if (aL === 'high') {
    teamwork.push('Designate specific times to review whether you are taking on too much of the team\'s emotional or administrative labor.');
    teamwork.push('Remember that disagreeing with a colleague\'s idea is not a personal attack on them.');
  } else {
    teamwork.push('Actively solicit input from team members who might be intimidated by your direct approach.');
    teamwork.push('Identify situations where group harmony may be more important than finding the perfectly optimal solution.');
  }
  if (eL === 'high') {
    teamwork.push('Leverage your energy to motivate the team during slumps, but be careful not to overwhelm them.');
  } else {
    teamwork.push('Look for behind-the-scenes ways to support the team, such as organizing documentation or conducting deep research.');
  }

  const timeManagement = [];
  if (cL === 'low') {
    timeManagement.push('Set artificial deadlines 24-48 hours before the actual deadline to create a buffer for last-minute rushes.');
    timeManagement.push('Prioritize your tasks using the Eisenhower Matrix (Urgent/Important) to avoid getting distracted by trivial items.');
  } else {
    timeManagement.push('Allocate specific time blocks for dealing with unexpected issues so they don\'t derail your entire schedule.');
    timeManagement.push('Review your task list weekly to ensure you aren\'t over-planning and leaving no room for agility.');
  }
  if (sL === 'low') {
    timeManagement.push('Tackle your most anxiety-inducing task first thing in the morning to clear mental overhead for the rest of the day.');
  } else {
    timeManagement.push('Ensure you are setting ambitious enough timelines; your calmness might lead you to work slower than necessary.');
  }

  const personalDevelopment = [];
  if (oL === 'low') {
    personalDevelopment.push('Commit to reading one book or attending one event per quarter on a topic entirely outside your usual interests.');
  } else if (oL === 'high') {
    personalDevelopment.push('Select one major creative interest and commit to mastering its foundational rules before attempting to break them.');
  }
  if (sL === 'low') {
    personalDevelopment.push('Develop a daily mindfulness or grounding practice to help regulate baseline anxiety levels.');
    personalDevelopment.push('Keep a "success journal" to remind yourself of past challenges you have successfully overcome.');
  } else {
    personalDevelopment.push('Seek out highly challenging, high-stakes environments where your natural composure provides a distinct advantage.');
    personalDevelopment.push('Practice emotional vocabulary to better articulate nuanced feelings, rather than just feeling "fine" or "stressed."');
  }

  // Ensure we have at least 3 items per category
  while (communication.length < 3) communication.push('Seek regular feedback on your communication style from a trusted colleague or friend.');
  while (workStudy.length < 3) workStudy.push('Regularly audit your physical and digital workspace for maximum efficiency.');
  while (teamwork.length < 3) teamwork.push('Take time to understand the unique personality profiles of your most frequent collaborators.');
  while (timeManagement.length < 3) timeManagement.push('Conduct a time-audit for one week to see where your hours actually go versus where you think they go.');
  while (personalDevelopment.length < 3) personalDevelopment.push('Set aside time quarterly for big-picture reflection on your goals and values.');

  return {
    communication: communication.slice(0, 4),
    workStudy: workStudy.slice(0, 4),
    teamwork: teamwork.slice(0, 4),
    timeManagement: timeManagement.slice(0, 4),
    personalDevelopment: personalDevelopment.slice(0, 4)
  };
}
