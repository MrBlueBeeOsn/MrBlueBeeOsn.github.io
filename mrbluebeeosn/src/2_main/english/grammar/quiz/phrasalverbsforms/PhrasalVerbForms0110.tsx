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

export default function PhrasalVerbForms0110(): React.JSX.Element {
	// Danh sách câu hỏi về English cơ bản
	const questions: Question[] = [
		{
			id: 1,
			question: "The flight to Tokyo wasn't ________ despite the heavy snowfall.",
			options: [
				"V1: call off",
				"V2: called off",
				"V3: called off",
				"V4: calling off",
				"V5: calls off"
			],
			correctAnswer: 2,
			explanation: "\"Call off\" means to cancel an event. Because this is a passive negative sentence (wasn't + past participle), the past participle form (V3) called off is required."
		},
		{
			id: 2,
			question: "How long has she been ________ her lost keys?",
			options: [
				"V1: look for",
				"V2: looked for",
				"V3: looked for",
				"V4: looking for",
				"V5: looks for"
			],
			correctAnswer: 3,
			explanation: "\"Look for\" means to search for something. In a present perfect continuous question (has + subject + been + V-ing), the present participle (V4) looking for is needed."
		},
		{
			id: 3,
			question: "Don't ________ the contract without checking the fine print first.",
			options: [
				"V1: sign off on",
				"V2: signed off on",
				"V3: signed off on",
				"V4: signing off on",
				"V5: signs off on"
			],
			correctAnswer: 0,
			explanation: "\"Sign off on\" means to give official approval to something. After Don't in a negative imperative, the base form (V1) sign off on is used."
		},
		{
			id: 4,
			question: "Did we ________ milk again this morning?",
			options: [
				"V1: run out of",
				"V2: ran out of",
				"V3: run out of",
				"V4: running out of",
				"V5: runs out of"
			],
			correctAnswer: 0,
			explanation: "\"Run out of\" means to finish the supply of something. Even though the question is in the past tense, the auxiliary verb Did is followed by the base form (V1) run out of."
		},
		{
			id: 5,
			question: "He didn't ________ Spanish until he moved to Madrid.",
			options: [
				"V1: pick up",
				"V2: picked up",
				"V3: picked up",
				"V4: picking up",
				"V5: picks up"
			],
			correctAnswer: 0,
			explanation: "\"Pick up\" means to learn a language or skill informally. After the negative auxiliary didn't, the main verb must return to its base form (V1) pick up."
		},
		{
			id: 6,
			question: "Does the manager usually ________ unfinished tasks every Friday?",
			options: [
				"V1: follow up on",
				"V2: followed up on",
				"V3: followed up on",
				"V4: following up on",
				"V5: follows up on"
			],
			correctAnswer: 0,
			explanation: "\"Follow up on\" means to check the progress of something. Although the subject (the manager) is third-person singular, the auxiliary Does carries the tense, requiring the base form (V1) follow up on."
		},
		{
			id: 7,
			question: "He ________ smoking two years ago and feels much healthier now.",
			options: [
				"V1: give up",
				"V2: gave up",
				"V3: given up",
				"V4: giving up",
				"V5: gives up"
			],
			correctAnswer: 1,
			explanation: "\"Give up\" means to quit a habit. The time marker two years ago indicates the simple past tense, so the past simple form (V2) gave up is correct."
		},
		{
			id: 8,
			question: "Has the new safety policy ________ any real improvements yet?",
			options: [
				"V1: bringing about",
				"V2: brought about",
				"V3: brought about",
				"V4: bringing about",
				"V5: brings about"
			],
			correctAnswer: 2,
			explanation: "\"Bring about\" means to cause something to happen. In a present perfect question (Has + subject + past participle), the past participle (V3) brought about is required."
		},
		{
			id: 9,
			question: "She avoids ________ things until the last minute so she doesn't get stressed.",
			options: [
				"V1: put off",
				"V2: put off",
				"V3: put off",
				"V4: putting off",
				"V5: puts off"
			],
			correctAnswer: 3,
			explanation: "\"Put off\" means to postpone or delay. The verb avoids is followed by a gerund (-ing form), making V4 (putting off) the correct choice."
		},
		{
			id: 10,
			question: "Good communication always ________ the best in a team.",
			options: [
				"V1: bring out",
				"V2: brought out",
				"V3: brought out",
				"V4: bringing out",
				"V5: brings out"
			],
			correctAnswer: 4,
			explanation: "\"Bring out\" means to make a quality or ability noticeable. For a general truth with an uncountable singular subject (Good communication), the third-person singular form (V5) brings out is used."
		}
	];

	return (

		<main className="image image2">
		
			<article>
				
				<h4><HashLink smooth to="/grammar#phrasal-verb-forms"><mark className="highlight-tertiary-padding-4-8">Phrasal Verb Forms</mark></HashLink></h4>
	
				<header className="quiz-header">
					<h1 className="margin-y-50 text-center">Phrasal Verb Forms 01-10</h1>
					<p className="subtitle text-center">Test your knowledge of Phrasal Verb Forms</p>
				</header>
	
				<EnglishPracticeQuiz questions={questions} />
	
				<div className="viewcounter">
	
					<div className="post-date no-margin">
						<span>deCEMber 13, 2026 · by 💎GEM ·</span>
					</div>
	
				</div>
	
			</article>
	
		</main>
	);
};