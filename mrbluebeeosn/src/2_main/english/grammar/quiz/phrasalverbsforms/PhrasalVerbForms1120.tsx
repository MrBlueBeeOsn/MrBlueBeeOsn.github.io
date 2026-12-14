// EnglishPracticeQuizDPDK.tsx

import React, { useState, useEffect } from 'react';
import EnglishPracticeQuiz from '../../../../../components/quiz/EnglishPracticeQuiz';

import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import EyeIcon from '@/components/view/EyeIcon';
import ViewCounter from '@/components/view/ViewCounter';
import LikeButton from '@/components/like/LikeButton';

interface Question {
	id: number;
	question: string;
	options: string[];
	correctAnswer: number;
	explanation: string;
}

export default function PhrasalVerbForms1120(): React.JSX.Element {
	// Danh sách câu hỏi về English cơ bản
	const questions: Question[] = [
		{
			id: 1,
			question: "Why did she ________ the job offer in London last week?",
			options: [
				"V1: turn down",
				"V2: turned down",
				"V3: turned down",
				"V4: turning down",
				"V5: turns down"
			],
			correctAnswer: 0,
			explanation: "\"Turn down\" means to reject or refuse an offer. In a past simple question with did, the main verb must be in its base form (V1) turn down."
		},
		{
			id: 2,
			question: "The new marketing campaign hasn't ________ as smoothly as we expected.",
			options: [
				"V1: go off",
				"V2: went off",
				"V3: gone off",
				"V4: going off",
				"V5: goes off"
			],
			correctAnswer: 2,
			explanation: "\"Go off\" (often used with well or smoothly) means to happen or proceed in a particular way. In a negative present perfect sentence (hasn't + past participle), the irregular past participle (V3) gone off is required."
		},
		{
			id: 3,
			question: "Our car ________ on the highway yesterday, so we had to call a tow truck.",
			options: [
				"V1: break down",
				"V2: broke down",
				"V3: broken down",
				"V4: breaking down",
				"V5: breaks down"
			],
			correctAnswer: 1,
			explanation: "\"Break down\" means to stop functioning mechanically. The time expression yesterday indicates the simple past tense, requiring the irregular past simple form (V2) broke down."
		},
		{
			id: 4,
			question: "Are you ________ your summer vacation in Japan this year?",
			options: [
				"V1: look forward to",
				"V2: looked forward to",
				"V3: looked forward to",
				"V4: looking forward to",
				"V5: looks forward to"
			],
			correctAnswer: 3,
			explanation: "\"Look forward to\" means to feel excited about something that is going to happen. In a present continuous question (Are + subject + V-ing), the present participle (V4) looking forward to is used."
		},
		{
			id: 5,
			question: "My younger brother never ________ his toys after playing with them.",
			options: [
				"V1: put away",
				"V2: put away",
				"V3: put away",
				"V4: putting away",
				"V5: puts away"
			],
			correctAnswer: 4,
			explanation: "\"Put away\" means to return something to its proper storage place. With a singular subject (My younger brother) and the frequency adverb never indicating a regular habit, the third-person singular form (V5) puts away is required."
		},
		{
			id: 6,
			question: "Who ________ the children while you were away on your business trip?",
			options: [
				"V1: look after",
				"V2: looked after",
				"V3: looked after",
				"V4: looking after",
				"V5: looks after"
			],
			correctAnswer: 1,
			explanation: "\"Look after\" means to take care of someone. Because Who acts as the subject of this past simple question (while you were away), no auxiliary did is used, and the past simple form (V2) looked after is needed."
		},
		{
			id: 7,
			question: "The fire alarm didn't ________ during the drill this morning.",
			options: [
				"V1: go off",
				"V2: went off",
				"V3: gone off",
				"V4: going off",
				"V5: goes off"
			],
			correctAnswer: 0,
			explanation: "\"Go off\" means to ring, explode, or start making a loud noise. Following the negative past auxiliary didn't, the verb takes its base form (V1) go off."
		},
		{
			id: 8,
			question: "Several important issues were ________ during the board meeting.",
			options: [
				"V1: bring up",
				"V2: brought up",
				"V3: brought up",
				"V4: bringing up",
				"V5: brings up"
			],
			correctAnswer: 2,
			explanation: "\"Bring up\" means to mention or introduce a topic for discussion. In the passive voice (were + past participle), the past participle form (V3) brought up is correct."
		},
		{
			id: 9,
			question: "Have you ________ how to solve the technical glitch yet?",
			options: [
				"V1: figure out",
				"V2: figured out",
				"V3: figured out",
				"V4: figuring out",
				"V5: figures out"
			],
			correctAnswer: 2,
			explanation: "\"Figure out\" means to understand or find the answer to a problem. In a present perfect question (Have + subject + past participle), the past participle (V3) figured out is required."
		},
		{
			id: 10,
			question: "She isn't keen on ________ late at the office every night.",
			options: [
				"V1: stay up",
				"V2: stayed up",
				"V3: stayed up",
				"V4: staying up",
				"V5: stays up"
			],
			correctAnswer: 3,
			explanation: "\"Stay up\" means to remain awake or working past the usual bedtime. Prepositions such as on in keen on must be followed by a gerund (-ing form), making V4 (staying up) the right choice."
		}
	];

	return (

		<main className="image image2">
		
			<article>
				
				<h4><HashLink smooth to="/grammar#phrasal-verb-forms"><mark className="highlight-tertiary-padding-4-8">Phrasal Verb Forms</mark></HashLink></h4>
	
				<header className="quiz-header">
					<h1 className="margin-y-50 text-center">Phrasal Verb Forms 11-20</h1>
					<p className="subtitle text-center">Test your knowledge of Phrasal Verb Forms</p>
				</header>
	
				<EnglishPracticeQuiz questions={questions} />
	
				<div className="viewcounter">
	
					<div className="post-date no-margin">
						<span>deCEMber 14, 2026 · by 💎GEM ·</span>
					</div>
	
				</div>
	
			</article>
	
		</main>
	);
};