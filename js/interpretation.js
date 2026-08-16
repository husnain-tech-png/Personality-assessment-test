export function getScoreBand(score) {
  if (score <= 20) return 'veryLow';
  if (score <= 40) return 'low';
  if (score <= 60) return 'moderate';
  if (score <= 80) return 'high';
  return 'veryHigh';
}

const interpretations = {
  openness: {
    veryLow: {
      band: 'veryLow',
      bandLabel: 'Very Low',
      summary: 'Your responses suggest a strong preference for the familiar, practical, and concrete. You likely value tradition, established methods, and clear, straightforward approaches to problems.',
      strengths: [
        'Excellent at executing practical, tried-and-true methods',
        'Strong appreciation for tradition and established systems',
        'Down-to-earth perspective that focuses on the concrete',
        'Consistency in habits and approaches'
      ],
      challenges: [
        'May resist beneficial changes or innovations',
        'Could overlook unconventional solutions to complex problems',
        'Might find abstract or highly theoretical discussions tedious'
      ],
      behavioral: 'People with similar scores tend to prefer a structured, predictable environment. You may find comfort in routines and familiar places, preferring to stick with what you know works rather than experimenting with untested approaches. You likely focus on practical realities rather than theoretical possibilities.',
      communication: 'Your communication style is likely direct, literal, and focused on practical matters. You may prefer conversations about concrete events, facts, and immediate realities rather than abstract concepts or philosophical debates. Others likely appreciate your straightforwardness.',
      workStyle: 'In work and learning environments, you may excel in roles that require adherence to established procedures and practical problem-solving. You might prefer clear guidelines and proven methods over open-ended, highly ambiguous tasks.',
      growth: [
        'Consider occasionally trying one new approach to a familiar task',
        'Practice exploring the "why" behind an idea, even if it seems impractical at first',
        'Try to remain open to others\' unconventional suggestions before dismissing them'
      ]
    },
    low: {
      band: 'low',
      bandLabel: 'Low',
      summary: 'Your responses indicate a preference for practicality and routine, though you are not entirely opposed to new experiences. You likely value common sense and straightforward solutions over theoretical concepts.',
      strengths: [
        'Pragmatic approach to problem-solving',
        'Ability to stay grounded in reality',
        'Reliability in following established processes',
        'Preference for clear, actionable ideas'
      ],
      challenges: [
        'May sometimes miss out on creative opportunities',
        'Could be occasionally hesitant to adopt new technologies or methods',
        'Might find highly creative or abstract tasks somewhat unengaging'
      ],
      behavioral: 'You generally prefer the known to the unknown, though you may occasionally enjoy familiar forms of entertainment or new experiences if they have a clear practical purpose. You likely make decisions based on concrete evidence and past experience rather than intuition or imagination.',
      communication: 'You likely communicate in a clear, sensible manner. While you can engage in abstract discussions if necessary, you probably prefer to bring the conversation back to practical applications and concrete facts.',
      workStyle: 'You may thrive in environments that offer stability and clear expectations. You are likely adept at taking existing processes and ensuring they run smoothly, preferring evolution over revolution in your work.',
      growth: [
        'Challenge yourself to brainstorm at least three different solutions to a problem',
        'Try engaging in a creative hobby or exploring a new topic outside your usual interests',
        'Practice asking "what if" occasionally to explore new possibilities'
      ]
    },
    moderate: {
      band: 'moderate',
      bandLabel: 'Moderate',
      summary: 'Your responses suggest a balance between practicality and creativity. You likely appreciate both established methods and new ideas, adapting your approach based on the situation.',
      strengths: [
        'Ability to balance traditional and innovative approaches',
        'Versatility in dealing with both concrete and abstract concepts',
        'Openness to change when there is a clear benefit',
        'Practical creativity'
      ],
      challenges: [
        'May occasionally feel torn between exploring new options and sticking to known methods',
        'Might sometimes struggle to fully commit to either highly traditional or highly radical approaches',
        'Could be perceived as indecisive when evaluating new ideas versus established ones'
      ],
      behavioral: 'People with similar scores tend to be adaptable. You can appreciate a good theoretical discussion but also know when it\'s time to focus on practical execution. You likely enjoy a mix of familiar routines and occasional novel experiences.',
      communication: 'Your communication likely strikes a balance between discussing ideas and focusing on facts. You can adapt your style to be more concrete or more abstract depending on your audience and the topic at hand.',
      workStyle: 'You likely function well in a variety of work environments. You can appreciate the need for structure while also recognizing when innovation is necessary. This makes you a versatile team member who can bridge the gap between highly creative and highly practical colleagues.',
      growth: [
        'Leverage your balanced perspective to mediate between highly creative and highly practical team members',
        'Consciously decide when a situation calls for a novel approach versus a tried-and-true method',
        'Explore ways to systematically inject creativity into your regular routines'
      ]
    },
    high: {
      band: 'high',
      bandLabel: 'High',
      summary: 'Your responses suggest a strong inclination toward intellectual curiosity and creative exploration. You likely enjoy engaging with new ideas, artistic experiences, and unconventional perspectives.',
      strengths: [
        'Natural creativity and ability to think outside conventional boundaries',
        'Intellectual curiosity that drives continuous learning and growth',
        'Comfort with ambiguity and complex, nuanced situations',
        'Appreciation for diverse perspectives and cultural experiences'
      ],
      challenges: [
        'May sometimes prioritize novelty over practicality',
        'Could occasionally struggle with routine or repetitive tasks',
        'Might spread attention across too many interests simultaneously'
      ],
      behavioral: 'People with similar scores tend to actively seek out new experiences and ideas. You may find yourself drawn to creative pursuits, intellectual discussions, and unconventional approaches to problems. You likely enjoy exploring different cultures, art forms, and philosophical perspectives.',
      communication: 'Your communication style may lean toward the abstract and conceptual. You might enjoy brainstorming sessions, theoretical discussions, and exploring "what if" scenarios. Others may appreciate your creative input and fresh perspectives.',
      workStyle: 'In work and learning environments, you may thrive in roles that allow for creative problem-solving and innovation. You might prefer flexible structures that leave room for experimentation over rigid, highly standardized processes.',
      growth: [
        'Practice balancing creative exploration with practical follow-through on projects',
        'Consider setting priorities when multiple interests compete for your attention',
        'Try to appreciate the value of routine and structure in achieving long-term goals'
      ]
    },
    veryHigh: {
      band: 'veryHigh',
      bandLabel: 'Very High',
      summary: 'Your responses indicate an exceptional level of intellectual curiosity, imagination, and openness to new experiences. You likely thrive on novelty, complex abstract concepts, and highly creative endeavors.',
      strengths: [
        'Exceptional capacity for innovative thinking and radical new ideas',
        'Deep appreciation for beauty, art, and complex theoretical concepts',
        'High adaptability to change and ambiguity',
        'Ability to see connections between seemingly unrelated concepts'
      ],
      challenges: [
        'May find highly structured or mundane tasks extremely draining',
        'Could be prone to getting lost in theoretical possibilities rather than taking practical action',
        'Might occasionally seem detached from day-to-day practicalities'
      ],
      behavioral: 'You likely have a rich inner life and a profound need for varied experiences. You may constantly seek out new intellectual challenges, avant-garde art, or unconventional ways of living. Routine and predictability may feel stifling to you.',
      communication: 'You probably communicate using metaphors, complex analogies, and abstract concepts. You may enjoy challenging the status quo in discussions and pushing boundaries. You might need to make a conscious effort to translate your visionary ideas into concrete terms for others.',
      workStyle: 'You are likely best suited for environments that demand continuous innovation, strategic visioning, or deep creative work. You may struggle in bureaucratic environments and instead thrive in roles that offer significant autonomy to explore and invent.',
      growth: [
        'Develop strategies to ground your visionary ideas in actionable, step-by-step plans',
        'Partner with more practical, detail-oriented individuals who can help execute your ideas',
        'Practice finding the "art" or novelty in everyday, necessary routines'
      ]
    }
  },
  conscientiousness: {
    veryLow: {
      band: 'veryLow',
      bandLabel: 'Very Low',
      summary: 'Your responses suggest a highly spontaneous and flexible approach to life. You likely prefer to keep your options open and may find rigid schedules, strict rules, and extensive planning to be restrictive.',
      strengths: [
        'Excellent ability to adapt to sudden changes',
        'Spontaneity that can lead to unexpected opportunities',
        'Comfort working in unstructured environments',
        'Tendency not to get bogged down in minor details'
      ],
      challenges: [
        'May struggle significantly with deadlines and long-term planning',
        'Could find it difficult to maintain organization and order',
        'Might occasionally fail to follow through on commitments'
      ],
      behavioral: 'People with similar scores tend to live in the moment rather than planning for the future. You may prefer to "go with the flow" and handle tasks as they arise rather than prioritizing them in advance. Organization may not be a natural priority for you.',
      communication: 'Your communication may be extemporaneous and unstructured. You likely prefer casual, flexible discussions over rigid agendas and formal meetings.',
      workStyle: 'In work and learning, you may excel in roles that require immediate, on-the-spot reactions rather than long-term strategic execution. You might find traditional office environments and strict schedules stifling.',
      growth: [
        'Try implementing one small organizational habit, like a daily top-3 task list',
        'Use tools like calendars and alarms to help manage time and commitments',
        'Practice breaking large projects into very small, immediate steps'
      ]
    },
    low: {
      band: 'low',
      bandLabel: 'Low',
      summary: 'Your responses indicate a preference for flexibility over rigid structure. While you can plan and organize when necessary, you likely prefer a more relaxed approach to tasks and deadlines.',
      strengths: [
        'Flexibility in changing directions when needed',
        'Ability to handle unexpected interruptions gracefully',
        'Relaxed approach that can reduce stress over minor details',
        'Capacity to improvise solutions'
      ],
      challenges: [
        'May sometimes procrastinate on important tasks',
        'Could occasionally miss details or make careless errors',
        'Might struggle to maintain long-term motivation for extended projects'
      ],
      behavioral: 'You likely appreciate having room to maneuver and may feel constrained by overly detailed plans. You probably tackle tasks in bursts of energy rather than through steady, methodical effort.',
      communication: 'You may prefer spontaneous interactions and might occasionally forget to follow up on minor conversational commitments. Your style is likely adaptable and easygoing.',
      workStyle: 'You may prefer environments that focus on results rather than strict adherence to processes. You likely work best when given autonomy over how and when tasks are completed, rather than being micro-managed.',
      growth: [
        'Develop a simple system for tracking important deadlines',
        'Try to set artificial deadlines a few days before actual ones to allow for a buffer',
        'Practice dedicating focused blocks of time to difficult tasks before taking breaks'
      ]
    },
    moderate: {
      band: 'moderate',
      bandLabel: 'Moderate',
      summary: 'Your responses suggest a balanced approach to organization and goal-setting. You are likely capable of being disciplined and structured when required, but also comfortable with flexibility and spontaneity.',
      strengths: [
        'Ability to balance planning with adaptability',
        'Reliable enough to meet important commitments',
        'Flexible enough to handle unexpected changes',
        'Practical approach to organization'
      ],
      challenges: [
        'May occasionally slip into disorganization during stressful periods',
        'Could sometimes struggle to maintain discipline for very long-term goals',
        'Might find it challenging to constantly switch between highly structured and unstructured tasks'
      ],
      behavioral: 'People with similar scores tend to be organized "enough" to get by without being overly obsessive. You likely have systems in place for important things but don\'t mind a little clutter or spontaneity in other areas.',
      communication: 'Your communication is likely balanced—you can be precise and detail-oriented when necessary, but also relaxed and informal when the situation allows.',
      workStyle: 'You likely function well in a variety of environments. You can handle structured project work but also adapt when plans change. You are generally reliable but may appreciate occasional flexibility in your schedule.',
      growth: [
        'Identify which areas of your life benefit most from structure and focus your organizational efforts there',
        'Recognize your natural rhythms and plan demanding tasks for when your focus is highest',
        'Use your adaptability to help teams navigate between planning and execution phases'
      ]
    },
    high: {
      band: 'high',
      bandLabel: 'High',
      summary: 'Your responses suggest a strong preference for organization, discipline, and goal-directed behavior. You likely value reliability, careful planning, and seeing tasks through to completion.',
      strengths: [
        'Strong reliability and dependability',
        'Excellent organizational and time-management skills',
        'Ability to maintain focus on long-term goals',
        'Attention to detail and commitment to quality'
      ],
      challenges: [
        'May sometimes struggle with sudden, unexpected changes to plans',
        'Could occasionally be overly critical of yourself or others when standards aren\'t met',
        'Might find it difficult to relax when tasks are unfinished'
      ],
      behavioral: 'You likely prefer a structured, tidy environment and enjoy making and following plans. You are probably known for your work ethic and ability to follow through on commitments. You likely think carefully before acting.',
      communication: 'Your communication is probably clear, prepared, and purposeful. You likely appreciate when others are punctual, clear in their expectations, and follow up on their promises.',
      workStyle: 'In work and learning, you likely excel in roles requiring detailed execution, project management, and consistency. You probably appreciate clear expectations, structured environments, and logical progression toward goals.',
      growth: [
        'Practice intentionally leaving minor tasks unfinished occasionally to build tolerance for ambiguity',
        'Try to incorporate deliberate flexibility or unstructured time into your schedule',
        'Ensure your high standards don\'t lead to burnout or excessive self-criticism'
      ]
    },
    veryHigh: {
      band: 'veryHigh',
      bandLabel: 'Very High',
      summary: 'Your responses indicate an exceptional level of self-discipline, organization, and drive for achievement. You likely hold yourself to very high standards and meticulously plan your approach to tasks and goals.',
      strengths: [
        'Exceptional capacity for focused, sustained effort',
        'Meticulous attention to detail and precision',
        'Outstanding reliability and commitment to responsibilities',
        'Strong ability to delay gratification for long-term success'
      ],
      challenges: [
        'May struggle significantly with spontaneity or unstructured environments',
        'Could be prone to perfectionism, leading to inefficiency',
        'Might judge others harshly if they don\'t share your level of discipline'
      ],
      behavioral: 'You likely thrive on routine, order, and clear objectives. You may find it difficult to relax if there is work to be done. You are likely highly deliberate in your actions and rarely act on impulse.',
      communication: 'You probably communicate with precision and expect the same from others. You likely value highly structured meetings with clear agendas and action items, and may grow impatient with digressions.',
      workStyle: 'You are likely suited for roles that demand high accuracy, complex planning, and steadfast reliability. However, you might find highly fluid or chaotic environments stressful. You likely drive projects to completion with relentless focus.',
      growth: [
        'Learn to distinguish between tasks that require perfection and those where "good enough" is sufficient',
        'Practice delegating tasks and accepting that others may complete them differently',
        'Consciously schedule time for relaxation and ensure you treat it with the same importance as work'
      ]
    }
  },
  extraversion: {
    veryLow: {
      band: 'veryLow',
      bandLabel: 'Very Low',
      summary: 'Your responses suggest a strong preference for solitude, quiet environments, and deep reflection. You likely find extensive social interaction draining and prefer independent activities.',
      strengths: [
        'Excellent capacity for deep, uninterrupted focus',
        'Independence and self-sufficiency',
        'Thoughtful, deliberate approach to social interactions',
        'Comfort with solitude and quiet contemplation'
      ],
      challenges: [
        'May find networking and self-promotion highly uncomfortable',
        'Could occasionally be overlooked in group settings or fast-paced environments',
        'Might struggle to initiate conversations or build new relationships quickly'
      ],
      behavioral: 'People with similar scores tend to be highly reserved and private. You likely recharge your energy by spending time alone. You may prefer observing rather than participating in large groups and likely maintain a small circle of close friends.',
      communication: 'Your communication style is likely thoughtful and reserved. You probably prefer written communication or one-on-one conversations over public speaking or group discussions. You tend to think carefully before speaking.',
      workStyle: 'In work and learning, you likely excel in independent roles that require prolonged focus and minimal interruptions. You may find open-plan offices, frequent meetings, and highly collaborative environments exhausting.',
      growth: [
        'Develop strategies for conserving and managing social energy during required events',
        'Practice occasionally sharing your thoughts earlier in group discussions',
        'Find low-pressure ways to network, such as one-on-one coffees rather than large mixers'
      ]
    },
    low: {
      band: 'low',
      bandLabel: 'Low',
      summary: 'Your responses indicate a preference for quieter, more intimate settings. While you can socialize when necessary, you generally prefer solitary activities or spending time with a small group of close friends.',
      strengths: [
        'Good listening skills and observant nature',
        'Ability to work well independently',
        'Meaningful, deep connections with close friends',
        'Calm presence in high-energy situations'
      ],
      challenges: [
        'May feel drained after long periods of social interaction',
        'Could sometimes be perceived by others as aloof or unapproachable',
        'Might hesitate to assert yourself in loud or competitive group settings'
      ],
      behavioral: 'You likely value your alone time and use it to recharge. While you may enjoy social events occasionally, you probably prefer to leave early or need a day of rest afterward. You tend to be more deliberate and less impulsive in social situations.',
      communication: 'You likely prefer meaningful conversations with individuals over making small talk with a crowd. You may take time to process information internally before sharing your perspective with others.',
      workStyle: 'You generally prefer to work autonomously or in small, focused teams. You may appreciate having a quiet space to concentrate and might find constant collaboration or frequent interruptions disruptive to your workflow.',
      growth: [
        'Communicate your need for quiet time to colleagues or loved ones so they understand your boundaries',
        'Prepare a few conversational talking points before attending social events to reduce anxiety',
        'Look for opportunities to lead or contribute in ways that don\'t require constant verbal interaction'
      ]
    },
    moderate: {
      band: 'moderate',
      bandLabel: 'Moderate',
      summary: 'Your responses suggest a balance between needing social interaction and needing alone time. You are likely an ambivert, able to enjoy lively social situations but also appreciative of quiet solitude.',
      strengths: [
        'Flexibility to adapt to both highly social and solitary situations',
        'Ability to relate to both highly extroverted and highly introverted individuals',
        'Balanced approach to collaboration and independent work',
        'Capacity to read the room and adjust your energy level'
      ],
      challenges: [
        'May occasionally struggle to figure out whether you need social time or alone time to recharge',
        'Could sometimes feel overwhelmed by highly extroverted groups, but bored when isolated for too long',
        'Might be misunderstood by others who expect you to consistently be either highly outgoing or highly reserved'
      ],
      behavioral: 'You likely enjoy socializing but have limits on your social endurance. You might be the life of the party one weekend and prefer to stay home with a book the next. Your social energy often depends on the context and the people involved.',
      communication: 'You can likely be expressive and outgoing when the situation calls for it, but are also comfortable listening and observing. You can handle small talk but probably prefer transitioning to more substantial topics.',
      workStyle: 'You are likely versatile, functioning well in collaborative team environments and independent projects. You probably appreciate a mix of meetings and focused, quiet work time in your schedule.',
      growth: [
        'Pay attention to your energy levels to better predict when you need social engagement versus solitude',
        'Use your balanced perspective to facilitate communication between more extreme introverts and extroverts',
        'Establish a routine that guarantees you both collaborative time and focused alone time'
      ]
    },
    high: {
      band: 'high',
      bandLabel: 'High',
      summary: 'Your responses suggest a strong preference for social interaction, stimulation, and activity. You are likely energetic, outgoing, and energized by being around other people.',
      strengths: [
        'Natural ability to connect with others and build networks',
        'Enthusiasm and positive energy in group settings',
        'Comfort with public speaking and taking the lead in social situations',
        'Quickness to act and respond to new opportunities'
      ],
      challenges: [
        'May struggle with prolonged periods of isolation or quiet',
        'Could sometimes speak before fully thinking things through',
        'Might inadvertently dominate conversations or overlook quieter individuals'
      ],
      behavioral: 'People with similar scores tend to seek out excitement and social engagement. You likely enjoy being active, meeting new people, and participating in group activities. You probably process your thoughts externally by talking them out.',
      communication: 'Your communication is likely expressive, fast-paced, and engaging. You probably enjoy thinking on your feet and brainstorming out loud. You may be very comfortable asserting your opinions and initiating conversations.',
      workStyle: 'In work and learning, you likely thrive in collaborative, fast-paced environments. You may excel in roles requiring networking, sales, leadership, or frequent team interaction. You might find solitary, deeply analytical work somewhat draining.',
      growth: [
        'Practice active listening and intentionally leaving space for quieter individuals to speak',
        'Cultivate the ability to focus on solitary tasks for extended periods',
        'Try taking a moment to process your thoughts internally before sharing them in important meetings'
      ]
    },
    veryHigh: {
      band: 'veryHigh',
      bandLabel: 'Very High',
      summary: 'Your responses indicate an exceptional level of sociability, energy, and assertiveness. You likely thrive in the center of attention and actively seek out high-stimulation environments and constant interaction.',
      strengths: [
        'Outstanding ability to energize and motivate groups',
        'Fearlessness in social situations and networking',
        'High capacity for enthusiasm, action, and rapid decision-making',
        'Exceptional comfort in the spotlight and public speaking'
      ],
      challenges: [
        'May find solitude or quiet environments highly uncomfortable or under-stimulating',
        'Could be prone to impulsivity and risk-taking for the sake of excitement',
        'Might overwhelm others with your high energy and assertiveness'
      ],
      behavioral: 'You likely crave constant activity and social contact. You may feel restless when alone and actively seek out crowds, parties, and fast-paced environments. You are probably very assertive and confident in expressing your desires.',
      communication: 'You likely communicate with high enthusiasm and may dominate conversations naturally. You probably think almost entirely out loud and prefer immediate, real-time discussions over asynchronous communication like email.',
      workStyle: 'You are likely best suited for highly interactive, dynamic roles such as public relations, sales, or charismatic leadership. You may struggle significantly in roles that require long hours of isolated, meticulous work.',
      growth: [
        'Consciously practice the skill of being alone with your thoughts without seeking external stimulation',
        'Be mindful of your conversational dominance; practice asking questions and letting others hold the floor',
        'Learn to channel your need for action into strategic planning rather than immediate execution'
      ]
    }
  },
  agreeableness: {
    veryLow: {
      band: 'veryLow',
      bandLabel: 'Very Low',
      summary: 'Your responses suggest a highly competitive, critical, and independent approach to social relations. You likely prioritize objective truth, personal goals, and efficiency over maintaining social harmony.',
      strengths: [
        'Exceptional ability to remain objective and unemotional in conflicts',
        'Willingness to ask tough questions and challenge the status quo',
        'Strong focus on personal goals and competitive success',
        'Resistance to peer pressure and groupthink'
      ],
      challenges: [
        'May frequently be perceived as hostile, uncooperative, or abrasive',
        'Could struggle significantly to build and maintain trust in relationships',
        'Might prioritize "being right" over team cohesion or others\' feelings'
      ],
      behavioral: 'People with similar scores tend to be skeptical of others\' motives and highly protective of their own interests. You likely view social interactions as negotiations or competitions. You are probably very comfortable with conflict and may even enjoy debate.',
      communication: 'Your communication is likely blunt, direct, and uncompromising. You probably do not sugarcoat your opinions and may find niceties or diplomacy to be inefficient or insincere.',
      workStyle: 'In work environments, you may excel in highly competitive roles where objective results matter more than relationships, such as certain types of negotiations or critical analysis. You likely struggle in roles requiring high empathy or customer service.',
      growth: [
        'Practice acknowledging others\' feelings before offering critical feedback',
        'Try to assume positive intent in others before reacting defensively or aggressively',
        'Learn to distinguish between debates that are necessary and those that only damage relationships'
      ]
    },
    low: {
      band: 'low',
      bandLabel: 'Low',
      summary: 'Your responses indicate a tendency to be skeptical, competitive, and straightforward. While you can be cooperative, you generally prioritize logic, efficiency, and your own interests over pleasing others.',
      strengths: [
        'Ability to make tough decisions without being overly swayed by emotion',
        'Comfort addressing difficult issues that others might avoid',
        'Direct and clear communication style',
        'Strong sense of independence and self-advocacy'
      ],
      challenges: [
        'May sometimes lack tact in sensitive situations',
        'Could be perceived as untrusting or overly critical',
        'Might occasionally damage relationships through unnecessary arguments'
      ],
      behavioral: 'You are likely guard your time and resources carefully. You probably prefer to evaluate people and situations critically rather than accepting them at face value. You are comfortable standing your ground in disagreements.',
      communication: 'You likely prefer straightforward, no-nonsense communication. You may sometimes forget to use softening language, focusing entirely on the facts or the task at hand rather than the interpersonal dynamics.',
      workStyle: 'You generally prefer environments where competence and results are valued over politeness and harmony. You can be an effective problem-solver who cuts through pleasantries to get to the core of an issue.',
      growth: [
        'Make a conscious effort to offer praise and positive feedback to colleagues and friends',
        'Practice using "I" statements rather than accusatory language during disagreements',
        'Consider the long-term value of relationship-building, even when it feels less efficient than direct action'
      ]
    },
    moderate: {
      band: 'moderate',
      bandLabel: 'Moderate',
      summary: 'Your responses suggest a balanced approach to interpersonal relationships. You are likely capable of being compassionate and cooperative, but also willing to stand up for yourself and challenge others when necessary.',
      strengths: [
        'Ability to balance empathy with objective judgment',
        'Capacity to cooperate while maintaining personal boundaries',
        'Flexibility to handle both supportive and critical roles',
        'Realistic expectations of others'
      ],
      challenges: [
        'May occasionally send mixed signals about your level of support versus skepticism',
        'Could sometimes struggle to navigate highly competitive or highly cooperative environments',
        'Might occasionally hesitate to fully commit to either a tough stance or a highly accommodating one'
      ],
      behavioral: 'People with similar scores tend to be generally friendly but not easily taken advantage of. You can work well in teams but also don\'t mind a healthy amount of competition. You likely trust others conditionally based on their actions.',
      communication: 'Your communication is likely adaptable—you can be diplomatic when needed, but also direct and firm when the situation requires it. You generally aim for fair exchanges rather than always conceding or always demanding.',
      workStyle: 'You are likely a versatile team member who can support colleagues while also keeping projects focused on realistic outcomes. You can navigate office politics without becoming overly involved in them.',
      growth: [
        'Recognize which situations require a more empathetic approach and which require a firmer stance',
        'Use your balanced perspective to mediate conflicts between highly agreeable and highly disagreeable individuals',
        'Ensure you clearly communicate your boundaries so others know where they stand with you'
      ]
    },
    high: {
      band: 'high',
      bandLabel: 'High',
      summary: 'Your responses suggest a strong preference for cooperation, harmony, and compassion. You likely value positive relationships and strive to be helpful, trusting, and considerate of others\' feelings.',
      strengths: [
        'Excellent ability to build trust and foster teamwork',
        'High empathy and understanding of others\' needs',
        'Tendency to create a positive, supportive environment',
        'Strong conflict resolution and peacemaking skills'
      ],
      challenges: [
        'May struggle to deliver necessary critical feedback or bad news',
        'Could sometimes put others\' needs too far ahead of your own',
        'Might occasionally be taken advantage of by more competitive individuals'
      ],
      behavioral: 'You likely prioritize social harmony and may actively try to avoid conflict. You probably assume the best in people and are quick to offer help or support. You likely find deep satisfaction in making others feel valued and comfortable.',
      communication: 'Your communication is likely polite, encouraging, and tactful. You probably use softening language and are careful not to offend. You are likely an excellent, empathetic listener.',
      workStyle: 'In work and learning, you likely excel in collaborative, supportive roles. You may thrive in human resources, counseling, teaching, or any role focused on team cohesion and customer satisfaction.',
      growth: [
        'Practice asserting your own needs and setting healthy boundaries',
        'Learn to view constructive criticism as a way of helping someone improve, rather than as a personal attack',
        'Remember that a certain amount of healthy conflict is often necessary for growth and problem-solving'
      ]
    },
    veryHigh: {
      band: 'veryHigh',
      bandLabel: 'Very High',
      summary: 'Your responses indicate an exceptional level of compassion, altruism, and desire for harmony. You likely go to great lengths to help others, maintain peace, and avoid interpersonal friction.',
      strengths: [
        'Profound capacity for empathy and caring for others',
        'Exceptional dedication to teamwork and group harmony',
        'High level of trustworthiness and loyalty',
        'Ability to make almost anyone feel accepted and valued'
      ],
      challenges: [
        'May frequently sacrifice your own well-being to accommodate others',
        'Could find it nearly impossible to advocate for yourself in conflicts',
        'Might be highly vulnerable to manipulation or exploitation'
      ],
      behavioral: 'You likely view the world through a lens of extreme cooperation. You may define your success by how much you help others. You likely find anger or confrontation highly distressing and will concede quickly to restore peace.',
      communication: 'You probably communicate with extreme deference and politeness. You may struggle to express disagreement directly, often relying on subtle hints or avoiding the topic altogether to spare feelings.',
      workStyle: 'You are likely drawn to caregiving, charitable work, or roles entirely focused on serving others. You may find competitive corporate environments or roles requiring tough negotiations to be deeply stressful and misaligned with your values.',
      growth: [
        'Learn that saying "no" is necessary for your own mental health and effectiveness',
        'Practice distinguishing between being "nice" and being authentic in relationships',
        'Seek out assertiveness training to learn how to advocate for your own needs respectfully'
      ]
    }
  },
  stability: {
    veryLow: {
      band: 'veryLow',
      bandLabel: 'Very Low',
      summary: 'Your responses suggest a high degree of emotional sensitivity and reactivity. You likely experience intense emotions, both positive and negative, and may frequently feel stressed, anxious, or overwhelmed by life\'s challenges.',
      strengths: [
        'Deep capacity for emotional experience and empathy',
        'High alertness to potential risks and problems',
        'Strong emotional investment in relationships and projects',
        'Authenticity and transparency in emotional expression'
      ],
      challenges: [
        'May struggle significantly to cope with stress and pressure',
        'Could frequently experience mood swings or extended periods of anxiety',
        'Might allow minor setbacks to significantly derail your focus and well-being'
      ],
      behavioral: 'People with similar scores tend to have a highly reactive nervous system. You may worry frequently about the future and dwell on past mistakes. You likely need significant time to recover from stressful events and may try to avoid high-pressure situations.',
      communication: 'Your communication may often reflect your internal emotional state. You might frequently express worry, frustration, or seek reassurance from others during difficult times.',
      workStyle: 'In work and learning, you may find high-pressure, fast-paced, or unpredictable environments to be extremely taxing. You likely perform best in calm, supportive, and predictable settings where expectations are clear and stress is minimized.',
      growth: [
        'Consider learning specific stress-reduction techniques such as mindfulness or cognitive reframing',
        'Practice recognizing when you are catastrophizing (assuming the worst possible outcome)',
        'Focus on building a robust support system and predictable routines to create a sense of safety'
      ]
    },
    low: {
      band: 'low',
      bandLabel: 'Low',
      summary: 'Your responses indicate that you are somewhat emotionally sensitive and prone to experiencing stress. While you can handle daily challenges, you may often feel anxious or easily frustrated when things don\'t go as planned.',
      strengths: [
        'Attunement to your own and others\' emotional states',
        'Caution and careful consideration of potential pitfalls',
        'Passion and emotional engagement with your interests',
        'Realistic awareness of your vulnerabilities'
      ],
      challenges: [
        'May take criticism very personally',
        'Could sometimes let anxiety interfere with performance or decision-making',
        'Might require more time than others to bounce back from disappointments'
      ],
      behavioral: 'You likely experience a wide range of emotions and may sometimes feel that your emotions control you rather than the other way around. You might frequently doubt yourself or feel self-conscious in evaluative situations.',
      communication: 'You may sometimes communicate defensively if you feel threatened or criticized. You likely value conversations where you feel safe and validated, and may struggle with confrontational interactions.',
      workStyle: 'You generally prefer environments that offer stability and emotional support. You can handle responsibilities but may become overwhelmed if deadlines are constantly shifting or if the environment is highly critical.',
      growth: [
        'Practice separating your self-worth from your performance or others\' opinions',
        'Develop a "toolkit" of healthy coping mechanisms for when you feel stressed (e.g., walking, journaling)',
        'Try to pause and observe your emotional reactions before responding to stressful situations'
      ]
    },
    moderate: {
      band: 'moderate',
      bandLabel: 'Moderate',
      summary: 'Your responses suggest a balanced emotional profile. You experience normal levels of stress and anxiety in difficult situations, but generally have the resilience to cope and recover effectively.',
      strengths: [
        'Ability to experience a full range of emotions while maintaining functioning',
        'Appropriate responses to stress (concerned when necessary, relaxed when possible)',
        'Relatable emotional expression',
        'Capacity to empathize with both calm and anxious individuals'
      ],
      challenges: [
        'May occasionally be caught off guard by unusually intense emotional reactions',
        'Could sometimes struggle to maintain composure during extended periods of high stress',
        'Might occasionally doubt your ability to handle crises'
      ],
      behavioral: 'People with similar scores tend to be emotionally stable most of the time but are not immune to life\'s ups and downs. You can handle everyday stressors reasonably well but may need support during major life crises.',
      communication: 'Your communication is likely emotionally balanced. You can express frustration or worry when appropriate, but you generally maintain composure in professional settings.',
      workStyle: 'You are likely adaptable, functioning well in most typical work environments. You can handle moderate pressure and deadlines, but would likely not thrive in constantly chaotic or hyper-stressful roles.',
      growth: [
        'Identify your specific triggers for stress and proactively plan how to manage them',
        'Continue building resilience by gradually exposing yourself to manageable challenges',
        'Maintain healthy lifestyle habits (sleep, exercise) as a baseline defense against stress'
      ]
    },
    high: {
      band: 'high',
      bandLabel: 'High',
      summary: 'Your responses suggest a high degree of emotional resilience, calmness, and ability to manage stress effectively. You likely maintain composure under pressure and recover quickly from setbacks.',
      strengths: [
        'Strong ability to remain calm and focused during crises',
        'Quick recovery from disappointments or failures',
        'Consistent and even-tempered mood',
        'Resistance to anxiety and worry'
      ],
      challenges: [
        'May sometimes appear unemotional or unaffected to those who are more sensitive',
        'Could occasionally underestimate the emotional impact of a situation on others',
        'Might fail to anticipate legitimate risks because you don\'t feel anxious about them'
      ],
      behavioral: 'You likely have a relaxed, easygoing approach to life\'s challenges. You probably don\'t dwell on past mistakes or worry excessively about the future. You tend to view problems as things to be solved rather than reasons to panic.',
      communication: 'Your communication is likely steady and reassuring. You probably do not escalate conflicts and can often defuse tense situations with your calm demeanor.',
      workStyle: 'In work and learning, you likely excel in high-pressure roles that require clear thinking during crises. You are probably a stabilizing force on your team, capable of handling tight deadlines and critical feedback without taking it personally.',
      growth: [
        'Ensure you are actively listening to and validating the feelings of more sensitive colleagues or loved ones',
        'Make sure your calmness isn\'t leading to complacency regarding real risks',
        'Practice expressing your own emotions, even positive ones, more openly'
      ]
    },
    veryHigh: {
      band: 'veryHigh',
      bandLabel: 'Very High',
      summary: 'Your responses indicate an exceptional level of emotional stability, calmness, and invulnerability to stress. You likely remain completely unflappable even in situations that would cause severe anxiety in most people.',
      strengths: [
        'Exceptional performance under extreme pressure or in emergencies',
        'Immunity to everyday worries, anxieties, and mood swings',
        'Profound capacity to think rationally when others are emotional',
        'Unshakeable confidence and self-assurance'
      ],
      challenges: [
        'May struggle to understand or relate to people who experience anxiety or strong negative emotions',
        'Could be perceived as cold, detached, or overly stoic',
        'Might ignore important emotional signals or fail to process grief/loss appropriately'
      ],
      behavioral: 'You likely experience very few negative emotions and recover from adversity almost instantly. You may find the concept of stress somewhat foreign. You are probably highly resilient and optimistic, trusting in your ability to handle whatever comes.',
      communication: 'You likely communicate with extreme rationality and objectivity. You may become impatient with emotional outbursts from others, preferring to focus entirely on logical solutions.',
      workStyle: 'You are likely suited for the most high-stress, high-stakes environments, such as emergency response, high-level crisis management, or extreme risk-taking roles. You remain exceptionally steady when chaos surrounds you.',
      growth: [
        'Make a conscious effort to develop cognitive empathy—understanding others\' emotional states even if you don\'t share them',
        'Recognize that feeling and expressing emotions is a healthy part of the human experience, not a weakness',
        'Be careful that your lack of fear doesn\'t lead you to take unnecessary or reckless risks'
      ]
    }
  }
};

export function getInterpretation(dimensionKey, score) {
  const band = getScoreBand(score);
  return interpretations[dimensionKey][band];
}

export function getAllInterpretations(scores) {
  const result = {};
  for (const dim in scores) {
    result[dim] = getInterpretation(dim, scores[dim]);
  }
  return result;
}
