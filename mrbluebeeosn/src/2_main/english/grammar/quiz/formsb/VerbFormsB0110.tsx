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

export default function VerbFormsB0110(): React.JSX.Element {
	// Danh sách câu hỏi về English cơ bản
	const questions: Question[] = [
		{
			id: 1,
			question: "The junior accountant needs to ______ all daily receipts before the end of the shift.",
			options: [
				"V1: organize",
				"V2: organized",
				"V3: organized",
				"V4: organizing",
				"V5: organizes"
			],
			correctAnswer: 0,
			explanation: "After \"need to,\" we use the base form V1 (organize) of the verb."
		},
		{
			id: 2,
			question: "Last fiscal year, the small business ______ its accounting software to a cloud-based system.",
			options: [
				"V1: upgrade",
				"V2: upgraded",
				"V3: upgraded",
				"V4: upgrading",
				"V5: upgrades"
			],
			correctAnswer: 1,
			explanation: "\"Last fiscal year\" indicates a completed action in the past, requiring the past simple form V2 (upgraded)."
		},
		{
			id: 3,
			question: "Every invoice must be ______ carefully by the accounts payable clerk before payment.",
			options: [
				"V1: check",
				"V2: checked",
				"V3: checked",
				"V4: checking",
				"V5: checks"
			],
			correctAnswer: 2,
			explanation: "In the passive voice structure (modal + be + past participle), we use V3 (checked)."
		},
		{
			id: 4,
			question: "Our bookkeeping team avoids ______ manual spreadsheets to minimize data entry errors.",
			options: [
				"V1: use",
				"V2: used",
				"V3: used",
				"V4: using",
				"V5: uses"
			],
			correctAnswer: 3,
			explanation: "The verb \"avoid\" is always followed by a gerund V4 (using)."
		},
		{
			id: 5,
			question: "The senior bookkeeper usually ______ the general ledger every Friday afternoon.",
			options: [
				"V1: review",
				"V2: reviewed",
				"V3: reviewed",
				"V4: reviewing",
				"V5: reviews"
			],
			correctAnswer: 4,
			explanation: "This describes a regular habit in the present with a third-person singular subject (\"The senior bookkeeper\"), so we use V5 (reviews)."
		},
		{
			id: 6,
			question: "The company has ______ all bank reconciliations for the third quarter.",
			options: [
				"V1: complete",
				"V2: completed",
				"V3: completed",
				"V4: completing",
				"V5: completes"
			],
			correctAnswer: 2,
			explanation: "The present perfect tense (have/has + past participle) requires V3 (completed)."
		},
		{
			id: 7,
			question: "______ the trial balance accurately is essential for preparing reliable financial statements.",
			options: [
				"V1: Prepare",
				"V2: Prepared",
				"V3: Prepared",
				"V4: Preparing",
				"V5: Prepares"
			],
			correctAnswer: 3,
			explanation: "A gerund V4 (Preparing) is used here as a noun to act as the subject of the sentence."
		},
		{
			id: 8,
			question: "Yesterday, the auditor ______ several discrepancies in the petty cash account.",
			options: [
				"V1: find",
				"V2: found",
				"V3: found",
				"V4: finding",
				"V5: finds"
			],
			correctAnswer: 1,
			explanation: "\"Yesterday\" specifies a past time, so the sentence uses the past simple form V2 (found)."
		},
		{
			id: 9,
			question: "Our accounting system automatically ______ a receipt whenever a customer pays online.",
			options: [
				"V1: generate",
				"V2: generated",
				"V3: generated",
				"V4: generating",
				"V5: generates"
			],
			correctAnswer: 4,
			explanation: "For a general fact or automated process with a singular subject (\"Our accounting system\"), we use the third-person singular form V5 (generates)."
		},
		{
			id: 10,
			question: "The financial manager made the clerk ______ the payroll discrepancies overnight.",
			options: [
				"V1: resolve",
				"V2: resolved",
				"V3: resolved",
				"V4: resolving",
				"V5: resolves"
			],
			correctAnswer: 0,
			explanation: "The causative verb \"make\" takes the bare infinitive V1 (resolve) in the structure \"make + someone + verb.\""
		}
	];

	return (

		<main className="image image2">
		
			<article>
				
				<h4><HashLink smooth to="/grammar#bookkeeping-verb-forms"><mark className="highlight-tertiary-padding-4-8">Bookkeeping Verb Forms</mark></HashLink></h4>
	
				<header className="quiz-header">
					<h1 className="margin-y-50 text-center">Bookkeeping Verb Forms 01-10</h1>
					<p className="subtitle text-center">Test your knowledge of Bookkeeping Verb Forms</p>
				</header>
	
				<EnglishPracticeQuiz questions={questions} />
	
				<div className="viewcounter">
	
					<div className="post-date no-margin">
						<span>deCEMber 28, 2026 · by 💎GEM ·</span>
					</div>
	
				</div>
	
			</article>
	
		</main>
	);
};