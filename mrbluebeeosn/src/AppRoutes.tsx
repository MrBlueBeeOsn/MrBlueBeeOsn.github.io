// import  from "";
// const  = lazy(() => import(''))
// <Suspense fallback={<></>}></Suspense>

import React from 'react';
import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

const Layout = lazy(() => import('@/components/body/Layout'));
const Posts = lazy(() => import('@/data/Posts'));

// 1_header import các chức năng và đường dẫn
	const Home = lazy(() => import('@/1_header/Home'));
	const SearchIndex = lazy(() => import('@/1_header/SearchIndex'));

// 2_main import các chức năng và đường dẫn
	const MrBeeOsn = lazy(() => import('@/2_main/msbeeosn/MrBeeOsn'));
	const AboutIndex = lazy(() => import('@/2_main/msbeeosn/_indexes/AboutIndex'));
	const ProjectIndex = lazy(() => import('@/2_main/msbeeosn/_indexes/ProjectIndex'));
	const JourneyIndex = lazy(() => import('@/2_main/msbeeosn/_indexes/JourneyIndex'));
	const ContactIndex = lazy(() => import('@/2_main/msbeeosn/_indexes/ContactIndex'));

// 2_main import các chức năng và đường dẫn Bookkeeping

	// 1. Bookkeeping
	const BookkeepingIndex = lazy(() => import('@/2_main/bookkeeping/_indexes/BookkeepingIndex'));
	const Bookkeeping = lazy(() => import('@/2_main/bookkeeping/Bookkeeping'));
	const Bookkeeper = lazy(() => import('@/2_main/bookkeeping/Bookkeeper'));
	const AccountsReceivable = lazy(() => import('@/2_main/bookkeeping/AccountsReceivable'));
	const AccountsPayable = lazy(() => import('@/2_main/bookkeeping/AccountsPayable'));
	const JournalEntry = lazy(() => import('@/2_main/bookkeeping/JournalEntry'));
	const GeneralLedger = lazy(() => import('@/2_main/bookkeeping/GeneralLedger'));
	const TrialBalance = lazy(() => import('@/2_main/bookkeeping/TrialBalance'));
	const AccountReconciliation = lazy(() => import('@/2_main/bookkeeping/AccountReconciliation'));

	// Quiz
	const Bookkeeping0110 = lazy(() => import('@/2_main/bookkeeping/quiz/Bookkeeping0110'));
	const Bookkeeping1120 = lazy(() => import('@/2_main/bookkeeping/quiz/Bookkeeping1120'));
	const EVBookkeepingQuiz = lazy(() => import('@/2_main/bookkeeping/quiz/EVBookkeepingQuiz'));
	const VNBookkeepingQuiz = lazy(() => import('@/2_main/bookkeeping/quiz/VNBookkeepingQuiz'));

// 2_main import các chức năng và đường dẫn

	// Mr.Bee Osn English Terms
	const SearchingAndClickableDictionary = lazy(() => import('@/2_main/english/mrbeeenglish/SearchingAndClickableDictionary'));

	// Test Tailwind
	const TestTailwind = lazy(() => import('@/components/test/TestTailwind'));

	// 1. English
	const EnglishIndex = lazy(() => import('@/2_main/english/_indexes/EnglishIndex'));
	const English = lazy(() => import('@/2_main/english/definition/English'));
	const TheEnglishLanguage = lazy(() => import('@/2_main/english/definition/TheEnglishLanguage'));
	const EnglishTeacher = lazy(() => import('@/2_main/english/definition/EnglishTeacher'));

	// EnglishMultipleChoice
	const EnglishMultipleChoice = lazy(() => import('@/2_main/english/quiz/EnglishMultipleChoice'));
	const MixedEnglishGrammarAndVocabulary = lazy(() => import('@/2_main/english/quiz/MixedEnglishGrammarAndVocabulary'));

	// IELTS
	const IELTSQuestions = lazy(() => import('@/2_main/english/quiz/ielts/IELTSQuestions'));

	// TOEIC
	const TOEICPractice = lazy(() => import('@/2_main/english/quiz/toeic/TOEICPractice'));

	// Paraphrasing Techniques Quiz
	const ParaphrasingTechniquesQuiz = lazy(() => import('@/2_main/english/quiz/paraphrasing/ParaphrasingTechniquesQuiz'));
	const EVParaphrasingTechniquesQuiz = lazy(() => import('@/2_main/english/quiz/paraphrasing/EVParaphrasingTechniquesQuiz'));

	
	// 
	const LIFOMethod = lazy(() => import('@/2_main/english/translation/LIFOMethod'));
	const Translating = lazy(() => import('@/2_main/english/translation/Translating'));


	// Dictation Exercise
	const DictationIndex = lazy(() => import('@/2_main/english/_indexes/DictationIndex'));

	// Dictation
	const DictationExercise = lazy(() => import('@/2_main/english/dictation/DictationExercise'));

	// Numbers
	const NumbersExercise0110 = lazy(() => import('@/2_main/english/dictation/numbers/NumbersExercise0110'));
	const NumbersExercise1120 = lazy(() => import('@/2_main/english/dictation/numbers/NumbersExercise1120'));
	const NumbersExercise00100 = lazy(() => import('@/2_main/english/dictation/numbers/NumbersExercise00100'));
	const NumbersExercise1001000 = lazy(() => import('@/2_main/english/dictation/numbers/NumbersExercise1001000'));

	// Colors
	const ColorsExercise0112 = lazy(() => import('@/2_main/english/dictation/colors/ColorsExercise0112'));
	

	

	// 2. Grammar
	const GrammarIndex = lazy(() => import('@/2_main/english/_indexes/GrammarIndex'));
	const Adverb = lazy(() => import('@/2_main/english/grammar/definition/Adverb'));
	const Verb = lazy(() => import('@/2_main/english/grammar/definition/Verb'));
	const Adjective = lazy(() => import('@/2_main/english/grammar/definition/Adjective'));
	const Noun = lazy(() => import('@/2_main/english/grammar/definition/Noun'));
	const VerbsAddS = lazy(() => import('@/2_main/english/grammar/verbs/VerbAddS'));
	const VerbAndS = lazy(() => import('@/2_main/english/grammar/verbs/Verb&S'));
	const VerbAndObject = lazy(() => import('@/2_main/english/grammar/verbs/Verb&Object'));
	const The6ElementFormula = lazy(() => import('@/2_main/english/grammar/wh-questions/The6ElementFormula'));
	const ContentClauses = lazy(() => import('@/2_main/english/grammar/wh-questions/ContentClauses'));
	const TensesChart = lazy(() => import('@/2_main/english/grammar/verbs/TensesChart'));
	const VerbForms = lazy(() => import('@/2_main/english/grammar/verbs/VerbForms'));
	const SixTypesofVerbs = lazy(() => import('@/2_main/english/grammar/verbs/SixTypesofVerbs'));
	const PREsentPERfect = lazy(() => import('@/2_main/english/grammar/verbs/PREsentPERfect'));

	
	// Adj
	const RecognizingADjectives = lazy(() => import('@/2_main/english/grammar/adj/RecognizingADjectives'));
	const TheAdjectiveTrap = lazy(() => import('@/2_main/english/grammar/adj/TheAdjectiveTrap'));
	
	// Modern Grammar
	
	const PrepositionPhrase = lazy(() => import('@/2_main/english/grammar/ModernGrammar/PrepositionPhrase'));
	const ModernGrammar = lazy(() => import('@/2_main/english/grammar/ModernGrammar/ModernGrammar'));
	const PhrasevsClause = lazy(() => import('@/2_main/english/grammar/ModernGrammar/PhrasevsClause'));
	const PredicatorAndAdjunct = lazy(() => import('@/2_main/english/grammar/ModernGrammar/Predicator&Adjunct'));
	const VerbAndPredicator = lazy(() => import('@/2_main/english/grammar/ModernGrammar/Verb&Predicator'));
	const FormsOFfTheVerb = lazy(() => import('@/2_main/english/grammar/ModernGrammar/FormsOFfTheVerb'));
	const Cambridge2002Framework = lazy(() => import('@/2_main/english/grammar/ModernGrammar/Cambridge2002Framework'));
	const Complements = lazy(() => import('@/2_main/english/grammar/ModernGrammar/Complements'));
	const Phrases = lazy(() => import('@/2_main/english/grammar/ModernGrammar/Phrases'));
	const CatenativeConstructions = lazy(() => import('@/2_main/english/grammar/ModernGrammar/CatenativeConstructions'));
	const PrepositionsAndTo = lazy(() => import('@/2_main/english/grammar/ModernGrammar/Prepositions&To'));


	// Bookkeeping Verb Forms
	const VerbFormsB0110 = lazy(() => import('@/2_main/english/grammar/quiz/formsb/VerbFormsB0110'));
	
	// Phrasal Verb Forms
	const PhrasalVerbForms0110 = lazy(() => import('@/2_main/english/grammar/quiz/phrasalverbsforms/PhrasalVerbForms0110'));
	const PhrasalVerbForms1120 = lazy(() => import('@/2_main/english/grammar/quiz/phrasalverbsforms/PhrasalVerbForms1120'));

	// Verb Forms
	const VerbForms0110 = lazy(() => import('@/2_main/english/grammar/quiz/forms/VerbForms0110'));
	const VerbForms1120 = lazy(() => import('@/2_main/english/grammar/quiz/forms/VerbForms1120'));
	const VerbForms2130 = lazy(() => import('@/2_main/english/grammar/quiz/forms/VerbForms2130'));

	
	
	// Quiz
	const GrammarQuiz = lazy(() => import('@/2_main/english/grammar/quiz/questions/GrammarQuiz'));
	const GrammarQuiz2 = lazy(() => import('@/2_main/english/grammar/quiz/questions/GrammarQuiz2'));
	const EVGrammarQuiz = lazy(() => import('@/2_main/english/grammar/quiz/questions/EVGrammarQuiz'));
	const EVGrammarQuiz2 = lazy(() => import('@/2_main/english/grammar/quiz/questions/EVGrammarQuiz2'));
	

	// Auxiliary Verbs
	const ENAuxiliaryVerbsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/auxiliaryverbs/AuxiliaryVerbsQuiz'));
	const EVAuxiliaryVerbsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/auxiliaryverbs/EVAuxiliaryVerbsQuiz'));
	const ENPrimaryAuxiliaryVerbsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/auxiliaryverbs/PrimaryAuxiliaryVerbsQuiz'));
	const EVPrimaryAuxiliaryVerbsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/auxiliaryverbs/EVPrimaryAuxiliaryVerbsQuiz'));

	// Tenses
	const EnglishTensesQuiz = lazy(() => import('@/2_main/english/grammar/quiz/tenses/EnglishTensesQuiz'));
	const EVEnglishTensesQuiz = lazy(() => import('@/2_main/english/grammar/quiz/tenses/EVEnglishTensesQuiz'));

	// Singular Plural Verbs
	const SingularPluralVerbsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/singularpluralverbs/SingularPluralVerbsQuiz'));
	const EVSingularPluralVerbsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/singularpluralverbs/EVSingularPluralVerbsQuiz'));

	// Singular Plural Nouns Quiz
	const SingularPluralNounsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/singularpluralnouns/SingularPluralNounsQuiz'));
	const EVSingularPluralNounsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/singularpluralnouns/EVSingularPluralNounsQuiz'));

	// Prepositions Quiz
	const PrepositionsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/prepositions/PrepositionsQuiz'));
	const EVPrepositionsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/prepositions/EVPrepositionsQuiz'));

	// Subject-Verb Agreement
	const SubjectVerbQuiz = lazy(() => import('@/2_main/english/grammar/quiz/s&v/SubjectVerbQuiz'));
	const EVSubjectVerbQuiz = lazy(() => import('@/2_main/english/grammar/quiz/s&v/EVSubjectVerbQuiz'));

	// S And Es In Nouns Verbs
	const SAndEsInNounsVerbsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/s&es/S&ESQuiz'));
	const EVSAndEsInNounsVerbsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/s&es/EVS&ESQuiz'));

	// Articles Quiz
	const ArticlesQuiz = lazy(() => import('@/2_main/english/grammar/quiz/articles/ArticlesQuiz'));
	const EVArticlesQuiz = lazy(() => import('@/2_main/english/grammar/quiz/articles/EVArticlesQuiz'));

	// Phrasal Verbs
	const PhrasalVerbsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/phrasalverbs/PhrasalVerbsQuiz'));
	const EVPhrasalVerbsQuiz = lazy(() => import('@/2_main/english/grammar/quiz/phrasalverbs/EVPhrasalVerbsQuiz'));

	// Gerunds and Infinitives
	const GerundsAndInfinitivesQuiz = lazy(() => import('@/2_main/english/grammar/quiz/ving&tov/GerundsandInfinitivesQuiz'));
	const EVGerundsAndInfinitivesQuiz = lazy(() => import('@/2_main/english/grammar/quiz/ving&tov/EVGerundsandInfinitivesQuiz'));

	// DC Quiz
	const DCQuiz = lazy(() => import('@/2_main/english/grammar/quiz/dc/DCQuiz'));
	const AdjectiveClausesQuiz = lazy(() => import('@/2_main/english/grammar/quiz/dc/AdjectiveClausesQuiz'));
	const AdverbClausesQuiz = lazy(() => import('@/2_main/english/grammar/quiz/dc/AdverbClausesQuiz'));
	const NounClausesQuiz = lazy(() => import('@/2_main/english/grammar/quiz/dc/NounClausesQuiz'));
	const EVDCQuiz = lazy(() => import('@/2_main/english/grammar/quiz/dc/EVDCQuiz'));
	const EVAdjectiveClausesQuiz = lazy(() => import('@/2_main/english/grammar/quiz/dc/EVAdjectiveClausesQuiz'));
	const EVAdverbClausesQuiz = lazy(() => import('@/2_main/english/grammar/quiz/dc/EVAdverbClausesQuiz'));
	const EVNounClausesQuiz = lazy(() => import('@/2_main/english/grammar/quiz/dc/EVNounClausesQuiz'));

	
	// 3. Pronunciation
	const PronunciationIndex = lazy(() => import('@/2_main/english/_indexes/PronunciationIndex'));
	const Pronunciation = lazy(() => import('@/2_main/english/pronunciation/definition/Pronunciation'));
	const IPA = lazy(() => import('@/2_main/english/pronunciation/definition/IPA'));
	const UnstressedWords = lazy(() => import('@/2_main/english/pronunciation/ipa/UnstressedWords'));
	const VowelSystem = lazy(() => import('@/2_main/english/pronunciation/ipa/VowelSystem'));
	const ClosedAndOpenSyllables = lazy(() => import('@/2_main/english/pronunciation/ipa/ClosedAndOpenSyllables'));
	const EDSounds = lazy(() => import('@/2_main/english/pronunciation/ipa/EDSounds'));
	const Schwa = lazy(() => import('@/2_main/english/pronunciation/ipa/Schwa'));
	const BanChatAmSchwa = lazy(() => import('@/2_main/english/pronunciation/ipa/BanChatAmSchwa'));
	const FlatAandDeepA = lazy(() => import('@/2_main/english/pronunciation/ipa/FlatAandDeepA'));

	const COMmenter = lazy(() => import('@/2_main/english/pronunciation/secret/COMmenter'));
	const ConnoisSEUR = lazy(() => import('@/2_main/english/pronunciation/secret/connoisSEUR'));


	// 4. Tiếng Anh
	const TiengAnhIndex = lazy(() => import('@/2_main/english/_indexes/TiengAnhIndex'));
	const BayDauPhuPhienAmTiengAnh1 = lazy(() => import('@/2_main/english/tienganh/pronunciation/BayDauPhuPhienAmTiengAnh1'));
	const BayDauPhuPhienAmTiengAnh2 = lazy(() => import('@/2_main/english/tienganh/pronunciation/BayDauPhuPhienAmTiengAnh2'));
	const NguyenAmDon = lazy(() => import('@/2_main/english/tienganh/pronunciation/NguyenAmDon'));
	const NguyenAmDoi = lazy(() => import('@/2_main/english/tienganh/pronunciation/NguyenAmDoi'));

	const GiaoVienTiengAnh = lazy(() => import('@/2_main/english/definition/WhatisanEnglishteacher'));

	const SauDangHanhDong2 = lazy(() => import('@/2_main/english/tienganh/verbs/SauDangHanhDong2'));

	const GerundsAndInfinitives = lazy(() => import('@/2_main/english/vocabulary/verb/GerundsAndInfinitives'));

	const BiMatVeTuDuyNgonNgu1 = lazy(() => import('@/2_main/english/tienganh/folder/BiMatVeTuDuyNgonNgu1'));
	const BiMatVeTuDuyNgonNgu2 = lazy(() => import('@/2_main/english/tienganh/folder/BiMatVeTuDuyNgonNgu2'));
	const BiMatVeTuDuyNgonNgu3 = lazy(() => import('@/2_main/english/tienganh/folder/BiMatVeTuDuyNgonNgu3'));

	const EmBEDdedStructure1 = lazy(() => import('@/2_main/english/tienganh/article/embeddedstructure/emBEDdedStructure1'));
	
	const NineBox1 = lazy(() => import('@/2_main/english/tienganh/article/3x3/NineBox1'));
	
	const SV1 = lazy(() => import('@/2_main/english/tienganh/article/sv/SV1'));
	const SV2 = lazy(() => import('@/2_main/english/tienganh/article/sv/SV2'));
	const SV3 = lazy(() => import('@/2_main/english/tienganh/article/sv/SV3'));
	const SV4 = lazy(() => import('@/2_main/english/tienganh/article/sv/SV4'));
	const SV5 = lazy(() => import('@/2_main/english/tienganh/article/sv/SV5'));
	const SV6 = lazy(() => import('@/2_main/english/tienganh/article/sv/SV6'));
	const SV7 = lazy(() => import('@/2_main/english/tienganh/article/sv/SV7'));
	const SV8 = lazy(() => import('@/2_main/english/tienganh/article/sv/SV8'));
	const SV9 = lazy(() => import('@/2_main/english/tienganh/article/sv/SV9'));
	
	const SuperWords1 = lazy(() => import('@/2_main/english/tienganh/article/superwords/SuperWords1'));
	const SuperWords2 = lazy(() => import('@/2_main/english/tienganh/article/superwords/SuperWords2'));
	const SuperWords3 = lazy(() => import('@/2_main/english/tienganh/article/superwords/SuperWords3'));
	const SuperWords4 = lazy(() => import('@/2_main/english/tienganh/article/superwords/SuperWords4'));
	const SuperWords5 = lazy(() => import('@/2_main/english/tienganh/article/superwords/SuperWords5'));
	const SuperWords6 = lazy(() => import('@/2_main/english/tienganh/article/superwords/SuperWords6'));
	const SuperWords7 = lazy(() => import('@/2_main/english/tienganh/article/superwords/SuperWords7'));
	const SuperWords8 = lazy(() => import('@/2_main/english/tienganh/article/superwords/SuperWords8'));
	const SuperWords9 = lazy(() => import('@/2_main/english/tienganh/article/superwords/SuperWords9'));

	
	const ThreeDC1 = lazy(() => import('@/2_main/english/tienganh/article/3dc/ThreeDC1'));
	const ThreeDC2 = lazy(() => import('@/2_main/english/tienganh/article/3dc/ThreeDC2'));
	const ThreeDC3 = lazy(() => import('@/2_main/english/tienganh/article/3dc/ThreeDC3'));
	const ThreeDC4 = lazy(() => import('@/2_main/english/tienganh/article/3dc/ThreeDC4'));
	const ThreeDC5 = lazy(() => import('@/2_main/english/tienganh/article/3dc/ThreeDC5'));
	const ThreeDC6 = lazy(() => import('@/2_main/english/tienganh/article/3dc/ThreeDC6'));
	const ThreeDC7 = lazy(() => import('@/2_main/english/tienganh/article/3dc/ThreeDC7'));
	const ThreeDC8 = lazy(() => import('@/2_main/english/tienganh/article/3dc/ThreeDC8'));
	const ThreeDC9 = lazy(() => import('@/2_main/english/tienganh/article/3dc/ThreeDC9'));

	const AdjPlacement1 = lazy(() => import('@/2_main/english/tienganh/article/adj/AdjPlacement1'));
	const AdjPlacement2 = lazy(() => import('@/2_main/english/tienganh/article/adj/AdjPlacement2'));
	const AdjPlacement3 = lazy(() => import('@/2_main/english/tienganh/article/adj/AdjPlacement3'));
	const AdjPlacement4 = lazy(() => import('@/2_main/english/tienganh/article/adj/AdjPlacement4'));
	const AdjPlacement5 = lazy(() => import('@/2_main/english/tienganh/article/adj/AdjPlacement5'));
	const AdjPlacement6 = lazy(() => import('@/2_main/english/tienganh/article/adj/AdjPlacement6'));
	const AdjPlacement7 = lazy(() => import('@/2_main/english/tienganh/article/adj/AdjPlacement7'));
	const AdjPlacement8 = lazy(() => import('@/2_main/english/tienganh/article/adj/AdjPlacement8'));
	const AdjPlacement9 = lazy(() => import('@/2_main/english/tienganh/article/adj/AdjPlacement9'));
	
	const LegoAssembly1 = lazy(() => import('@/2_main/english/tienganh/article/lego/LegoAssembly1'));
	const LegoAssembly2 = lazy(() => import('@/2_main/english/tienganh/article/lego/LegoAssembly2'));
	const LegoAssembly3 = lazy(() => import('@/2_main/english/tienganh/article/lego/LegoAssembly3'));
	const LegoAssembly4 = lazy(() => import('@/2_main/english/tienganh/article/lego/LegoAssembly4'));
	const LegoAssembly5 = lazy(() => import('@/2_main/english/tienganh/article/lego/LegoAssembly5'));
	const LegoAssembly6 = lazy(() => import('@/2_main/english/tienganh/article/lego/LegoAssembly6'));
	const LegoAssembly7 = lazy(() => import('@/2_main/english/tienganh/article/lego/LegoAssembly7'));
	const LegoAssembly8 = lazy(() => import('@/2_main/english/tienganh/article/lego/LegoAssembly8'));
	const LegoAssembly9 = lazy(() => import('@/2_main/english/tienganh/article/lego/LegoAssembly9'));

	const DependentClause1 = lazy(() => import('@/2_main/english/tienganh/thinking/DependentClause1'));
	const DependentClause2 = lazy(() => import('@/2_main/english/tienganh/thinking/dc/DependentClause2'));
	const DependentClause3 = lazy(() => import('@/2_main/english/tienganh/thinking/dc/DependentClause3'));
	const DependentClause4 = lazy(() => import('@/2_main/english/tienganh/thinking/dc/DependentClause4'));
	const DependentClause5 = lazy(() => import('@/2_main/english/tienganh/thinking/dc/DependentClause5'));
	const DependentClause6 = lazy(() => import('@/2_main/english/tienganh/thinking/dc/DependentClause6'));
	const DependentClause7 = lazy(() => import('@/2_main/english/tienganh/thinking/dc/DependentClause7'));
	const DependentClause8 = lazy(() => import('@/2_main/english/tienganh/thinking/dc/DependentClause8'));
	const DependentClause9 = lazy(() => import('@/2_main/english/tienganh/thinking/dc/DependentClause9'));

	const SentenceVariety1 = lazy(() => import('@/2_main/english/tienganh/thinking/SentenceVariety1'));
	const SentenceVariety2 = lazy(() => import('@/2_main/english/tienganh/thinking/sv/SentenceVariety2'));
	const SentenceVariety3 = lazy(() => import('@/2_main/english/tienganh/thinking/sv/SentenceVariety3'));
	const SentenceVariety4 = lazy(() => import('@/2_main/english/tienganh/thinking/sv/SentenceVariety4'));
	const SentenceVariety5 = lazy(() => import('@/2_main/english/tienganh/thinking/sv/SentenceVariety5'));
	const SentenceVariety6 = lazy(() => import('@/2_main/english/tienganh/thinking/sv/SentenceVariety6'));
	const SentenceVariety7 = lazy(() => import('@/2_main/english/tienganh/thinking/sv/SentenceVariety7'));
	const SentenceVariety8 = lazy(() => import('@/2_main/english/tienganh/thinking/sv/SentenceVariety8'));
	const SentenceVariety9 = lazy(() => import('@/2_main/english/tienganh/thinking/sv/SentenceVariety9'));


	const SVOMPT1 = lazy(() => import('@/2_main/english/tienganh/thinking/SVOMPT1'));
	const SVOMPT2 = lazy(() => import('@/2_main/english/tienganh/thinking/svompt/SVOMPT2'));
	const SVOMPT3 = lazy(() => import('@/2_main/english/tienganh/thinking/svompt/SVOMPT3'));
	const SVOMPT4 = lazy(() => import('@/2_main/english/tienganh/thinking/svompt/SVOMPT4'));
	const SVOMPT5 = lazy(() => import('@/2_main/english/tienganh/thinking/svompt/SVOMPT5'));
	const SVOMPT6 = lazy(() => import('@/2_main/english/tienganh/thinking/svompt/SVOMPT6'));
	const SVOMPT7 = lazy(() => import('@/2_main/english/tienganh/thinking/svompt/SVOMPT7'));
	const SVOMPT8 = lazy(() => import('@/2_main/english/tienganh/thinking/svompt/SVOMPT8'));

	const ThinkStraightFlowFast1 = lazy(() => import('@/2_main/english/tienganh/thinking/ThinkStraightFlowFast1'));
	const ThinkStraightFlowFast2 = lazy(() => import('@/2_main/english/tienganh/thinking/tsff/ThinkStraightFlowFast2'));
	const ThinkStraightFlowFast3 = lazy(() => import('@/2_main/english/tienganh/thinking/tsff/ThinkStraightFlowFast3'));
	const ThinkStraightFlowFast4 = lazy(() => import('@/2_main/english/tienganh/thinking/tsff/ThinkStraightFlowFast4'));
	const ThinkStraightFlowFast5 = lazy(() => import('@/2_main/english/tienganh/thinking/tsff/ThinkStraightFlowFast5'));
	const ThinkStraightFlowFast6 = lazy(() => import('@/2_main/english/tienganh/thinking/tsff/ThinkStraightFlowFast6'));
	const ThinkStraightFlowFast7 = lazy(() => import('@/2_main/english/tienganh/thinking/tsff/ThinkStraightFlowFast8'));
	const ThinkStraightFlowFast8 = lazy(() => import('@/2_main/english/tienganh/thinking/tsff/ThinkStraightFlowFast7'));

	const TheBeautyOfTheGirl1 = lazy(() => import('@/2_main/english/tienganh/adjective/TheBeautyOfTheGirl1'));
	const TheBeautyOfTheGirl2 = lazy(() => import('@/2_main/english/tienganh/thinking/bg/TheBeautyOfTheGirl2'));
	const TheBeautyOfTheGirl3 = lazy(() => import('@/2_main/english/tienganh/thinking/bg/TheBeautyOfTheGirl3'));
	const TheBeautyOfTheGirl4 = lazy(() => import('@/2_main/english/tienganh/thinking/bg/TheBeautyOfTheGirl4'));
	const TheBeautyOfTheGirl5 = lazy(() => import('@/2_main/english/tienganh/thinking/bg/TheBeautyOfTheGirl5'));

	const NamDangDongTuVangRong2 = lazy(() => import('@/2_main/english/tienganh/folder/NamDangDongTuVangRong2'));
	const NamDangDongTuVangRong1 = lazy(() => import('@/2_main/english/tienganh/folder/NamDangDongTuVangRong1'));


	const DichCumDanhTuTiengAnh = lazy(() => import('@/2_main/english/tienganh/folder/DichCumDanhTuTiengAnh'));
	const DichCumDongTuTiengAnh = lazy(() => import('@/2_main/english/tienganh/folder/DichCumDongTuTiengAnh'));
	const DichCauHoiTiengAnh = lazy(() => import('@/2_main/english/tienganh/folder/DichCauHoiTiengAnh'));

	const VietCumDanhTuTiengAnh = lazy(() => import('@/2_main/english/tienganh/folder/VietCumDanhTuTiengAnh'))
	const VietCumDongTuTiengAnh = lazy(() => import('@/2_main/english/tienganh/folder/VietCumDongTuTiengAnh'));

	const SapXepCumDanhTuTiengAnh = lazy(() => import('@/2_main/english/tienganh/folder/SapXepCumDanhTuTiengAnh'))
	const SapXepCumDongTuTiengAnh = lazy(() => import('@/2_main/english/tienganh/folder/SapXepCumDongTuTiengAnh'));

	const NhanDienCumDanhTuTiengAnh = lazy(() => import('@/2_main/english/tienganh/folder/NhanDienCumDanhTuTiengAnh'))
	const NhanDienCumDongTuTiengAnh = lazy(() => import('@/2_main/english/tienganh/folder/NhanDienCumDongTuTiengAnh'))

	const DichCauTiengVietSangTiengAnh = lazy(() => import('@/2_main/english/tienganh/folder/DichCauTiengVietSangTiengAnh'))

	const PhanTichCauTiengAnh = lazy(() => import('@/2_main/english/tienganh/folder/PhanTichCauTiengAnh'))
	const Nho12ThoiGianHanhDong = lazy(() => import('@/2_main/english/tienganh/folder/Nho12ThoiGianHanhDong'))
	const ThiTiengAnh = lazy(() => import('@/2_main/english/tienganh/folder/ThiTiengAnh'))

	const VietTiengAnhMuotMaHon = lazy(() => import('@/2_main/english/tienganh/VietTiengAnhMuotMaHon'))


	const TheAdjectiveHeadFirst = lazy(() => import('@/2_main/english/tienganh/adjective/TheAdjectiveHeadFirst'))


	// vocabulary

	const IrregularVerbs = lazy(() => import('@/2_main/english/vocabulary/verb/IrregularVerbs'))
	const PhrasalVerbs = lazy(() => import('@/2_main/english/vocabulary/verb/PhrasalVerbs'))

	
	// Vocabulary
	const VocabularyIndex = lazy(() => import('@/2_main/english/_indexes/VocabularyIndex'));



	// 1. Nouns
	const Fruits = lazy(() => import('@/2_main/english/vocabulary/noun/Fruits'));
	const Vegetables = lazy(() => import('@/2_main/english/vocabulary/noun/Vegetables'));
	const VietnameseFruits = lazy(() => import('@/2_main/english/vocabulary/noun/VietnameseFruits'));
	const VietnameseVegetables = lazy(() => import('@/2_main/english/vocabulary/noun/VietnameseVegetables'));


	// 2. Verbs
	const READ = lazy(() => import('@/2_main/english/vocabulary/verb/READ1'));
	const CLEAR = lazy(() => import('@/2_main/english/vocabulary/verb/CLEAR1'));
	const ReSPOND = lazy(() => import('@/2_main/english/vocabulary/verb/reSPOND1'));
	const CreATE = lazy(() => import('@/2_main/english/vocabulary/verb/creATE1'));
	



	// 6. Adjectives
	const BEAUtiful = lazy(() => import('@/2_main/english/vocabulary/adj/BEAUtiful1'));
	const AtTRACtive = lazy(() => import('@/2_main/english/vocabulary/adj/atTRACtive1'));
	const GRATEful = lazy(() => import('@/2_main/english/vocabulary/adj/GRATEful1'));



	// 7. DC

	
	
	const When = lazy(() => import('@/2_main/english/vocabulary/adverbs/When'));
	const If = lazy(() => import('@/2_main/english/vocabulary/adverbs/If'));
	const Although = lazy(() => import('@/2_main/english/vocabulary/adverbs/Although'));
	const Because = lazy(() => import('@/2_main/english/vocabulary/adverbs/Because'));
	
	










	// 5. Vocabulary - Tính chính xác
	const ACcurately1 = lazy(() => import('@/2_main/english/vocabulary/tinhchinhxac/ACcurately1'));
	const ACcurately2 = lazy(() => import('@/2_main/english/vocabulary/tinhchinhxac/ACcurately2'));
	const PreCISEly1 = lazy(() => import('@/2_main/english/vocabulary/tinhchinhxac/preCISEly1'));
	const PreCISEly2 = lazy(() => import('@/2_main/english/vocabulary/tinhchinhxac/preCISEly2'));
	const CorRECTly1 = lazy(() => import('@/2_main/english/vocabulary/tinhchinhxac/corRECTly1'));
	const CorRECTly2 = lazy(() => import('@/2_main/english/vocabulary/tinhchinhxac/corRECTly2'));
	const ExACTly1 = lazy(() => import('@/2_main/english/vocabulary/tinhchinhxac/eXACTly1'));
	const ExACTly2 = lazy(() => import('@/2_main/english/vocabulary/tinhchinhxac/eXACTly2'));

	// 5. Vocabulary - Tính tỉ mỉ
	const PAINstakingly1 = lazy(() => import('@/2_main/english/vocabulary/tinhtimi/PAINstakingly1'));
	const PAINstakingly2 = lazy(() => import('@/2_main/english/vocabulary/tinhtimi/PAINstakingly2'));
	const THORoughly1 = lazy(() => import('@/2_main/english/vocabulary/tinhtimi/THORoughly1'));
	const THORoughly2 = lazy(() => import('@/2_main/english/vocabulary/tinhtimi/THORoughly2'));
	const DILigently1 = lazy(() => import('@/2_main/english/vocabulary/tinhtimi/DILigently1'));
	const DILigently2 = lazy(() => import('@/2_main/english/vocabulary/tinhtimi/DILigently2'));
	const SCRUpulously1 = lazy(() => import('@/2_main/english/vocabulary/tinhtimi/SCRUpulously1'));
	const SCRUpulously2 = lazy(() => import('@/2_main/english/vocabulary/tinhtimi/SCRUpulously2'));

	// 5. Vocabulary - Tính rõ ràng
	const CLEARly1 = lazy(() => import('@/2_main/english/vocabulary/tinhrorang/CLEARly1'));
	const CLEARly2 = lazy(() => import('@/2_main/english/vocabulary/tinhrorang/CLEARly2'));
	const OBviously1 = lazy(() => import('@/2_main/english/vocabulary/tinhrorang/OBviously1'));
	const OBviously2 = lazy(() => import('@/2_main/english/vocabulary/tinhrorang/OBviously2'));
	const EVidently1 = lazy(() => import('@/2_main/english/vocabulary/tinhrorang/EVidently1'));
	const EVidently2 = lazy(() => import('@/2_main/english/vocabulary/tinhrorang/EVidently2'));
	const VISibly1 = lazy(() => import('@/2_main/english/vocabulary/tinhrorang/VISibly1'));
	const VISibly2 = lazy(() => import('@/2_main/english/vocabulary/tinhrorang/VISibly2'));

	// 6. Vocabulary - Tính xác thực
	const ACtually1 = lazy(() => import('@/2_main/english/vocabulary/tinhxacthuc/ACtually1'));
	const ACtually2 = lazy(() => import('@/2_main/english/vocabulary/tinhxacthuc/ACtually2'));
	const TRUly1 = lazy(() => import('@/2_main/english/vocabulary/tinhxacthuc/TRUly1'));
	const TRUly2 = lazy(() => import('@/2_main/english/vocabulary/tinhxacthuc/TRUly2'));
	const REally1 = lazy(() => import('@/2_main/english/vocabulary/tinhxacthuc/REally1'));
	const REally2 = lazy(() => import('@/2_main/english/vocabulary/tinhxacthuc/REally2'));
	const GENuinely1 = lazy(() => import('@/2_main/english/vocabulary/tinhxacthuc/GENuinely1'));
	const GENuinely2 = lazy(() => import('@/2_main/english/vocabulary/tinhxacthuc/GENuinely2'));

	// 7. Vocabulary - Tính chắc chắn
	const CERtainly1 = lazy(() => import('@/2_main/english/vocabulary/tinhchacchan/CERtainly1'));
	const CERtainly2 = lazy(() => import('@/2_main/english/vocabulary/tinhchacchan/CERtainly2'));
	const DEFinitely1 = lazy(() => import('@/2_main/english/vocabulary/tinhchacchan/DEFinitely1'));
	const DEFinitely2 = lazy(() => import('@/2_main/english/vocabulary/tinhchacchan/DEFinitely2'));
	const AbsoLUTEly1 = lazy(() => import('@/2_main/english/vocabulary/tinhchacchan/ABsolutely1'));
	const AbsoLUTEly2 = lazy(() => import('@/2_main/english/vocabulary/tinhchacchan/ABsolutely2'));
	const SUREly1 = lazy(() => import('@/2_main/english/vocabulary/tinhchacchan/SUREly1'));
	const SUREly2 = lazy(() => import('@/2_main/english/vocabulary/tinhchacchan/SUREly2'));

	// 8. Vocabulary - Tính lặp lại
	const AGAIN1 = lazy(() => import('@/2_main/english/vocabulary/thoigianlaplai/aGAIN1'));
	const AGAIN2 = lazy(() => import('@/2_main/english/vocabulary/thoigianlaplai/aGAIN2'));
	const OFten1 = lazy(() => import('@/2_main/english/vocabulary/thoigianlaplai/OFten1'));
	const OFten2 = lazy(() => import('@/2_main/english/vocabulary/thoigianlaplai/OFten2'));
	const RePEATedly1 = lazy(() => import('@/2_main/english/vocabulary/thoigianlaplai/rePEATedly1'));
	const RePEATedly2 = lazy(() => import('@/2_main/english/vocabulary/thoigianlaplai/rePEATedly2'));
	const FREquently1 = lazy(() => import('@/2_main/english/vocabulary/thoigianlaplai/FREquently1'));
	const FREquently2 = lazy(() => import('@/2_main/english/vocabulary/thoigianlaplai/FREquently2'));
	const Usually1 = lazy(() => import('@/2_main/english/vocabulary/thoigianlaplai/Usually1'));
	const Usually2 = lazy(() => import('@/2_main/english/vocabulary/thoigianlaplai/Usually2'));

	// 9. Vocabulary - Tính hiếm
	const SELdom1 = lazy(() => import('@/2_main/english/vocabulary/thoigianhiem/SELdom1'));
	const SELdom2 = lazy(() => import('@/2_main/english/vocabulary/thoigianhiem/SELdom2'));
	const SOMEtimes1 = lazy(() => import('@/2_main/english/vocabulary/thoigianhiem/SOMEtimes1'));
	const SOMEtimes2 = lazy(() => import('@/2_main/english/vocabulary/thoigianhiem/SOMEtimes2'));
	const RAREly1 = lazy(() => import('@/2_main/english/vocabulary/thoigianhiem/RAREly1'));
	const RAREly2 = lazy(() => import('@/2_main/english/vocabulary/thoigianhiem/RAREly2'));
	const OcCAsionally1 = lazy(() => import('@/2_main/english/vocabulary/thoigianhiem/ocCAsionally1'));
	const OcCAsionally2 = lazy(() => import('@/2_main/english/vocabulary/thoigianhiem/ocCAsionally2'));

	// 10. Vocabulary - Tính liên tục
	const ALways1 = lazy(() => import('@/2_main/english/vocabulary/co/ALways1'));
	const ALways2 = lazy(() => import('@/2_main/english/vocabulary/co/ALways2'));
	const YES1 = lazy(() => import('@/2_main/english/vocabulary/co/YES1'));
	const YES2 = lazy(() => import('@/2_main/english/vocabulary/co/YES2'));
	const EVer1 = lazy(() => import('@/2_main/english/vocabulary/co/EVer1'));
	const EVer2 = lazy(() => import('@/2_main/english/vocabulary/co/EVer2'));

	// 11. Vocabulary - Tính không liên tục
	const NO1 = lazy(() => import('@/2_main/english/vocabulary/khong/NO1'));
	const NO2 = lazy(() => import('@/2_main/english/vocabulary/khong/NO2'));
	const NOT1 = lazy(() => import('@/2_main/english/vocabulary/khong/NOT1'));
	const NOT2 = lazy(() => import('@/2_main/english/vocabulary/khong/NOT2'));
	const NEVer1 = lazy(() => import('@/2_main/english/vocabulary/khong/NEVer1'));
	const NEVer2 = lazy(() => import('@/2_main/english/vocabulary/khong/NEVer2'));

	// 12. Vocabulary - Mức độ cao
	const SO1 = lazy(() => import('@/2_main/english/vocabulary/mucdocao/SO1'));
	const SO2 = lazy(() => import('@/2_main/english/vocabulary/mucdocao/SO2'));
	const VERy1 = lazy(() => import('@/2_main/english/vocabulary/mucdocao/VERy1'));
	const VERy2 = lazy(() => import('@/2_main/english/vocabulary/mucdocao/VERy2'));
	const ExTREMEly1 = lazy(() => import('@/2_main/english/vocabulary/mucdocao/exTREMEly1'));
	const ExTREMEly2 = lazy(() => import('@/2_main/english/vocabulary/mucdocao/exTREMEly2'));
	const HIGHly1 = lazy(() => import('@/2_main/english/vocabulary/mucdocao/HIGHly1'));
	const HIGHly2 = lazy(() => import('@/2_main/english/vocabulary/mucdocao/HIGHly2'));
	const GREATly1 = lazy(() => import('@/2_main/english/vocabulary/mucdocao/GREATly1'));
	const GREATly2 = lazy(() => import('@/2_main/english/vocabulary/mucdocao/GREATly2'));

	// 13. Vocabulary - Không chắc chắn
	const MAYbe1 = lazy(() => import('@/2_main/english/vocabulary/khongchacchan/MAYbe1'));
	const MAYbe2 = lazy(() => import('@/2_main/english/vocabulary/khongchacchan/MAYbe2'));
	const PerHAPS1 = lazy(() => import('@/2_main/english/vocabulary/khongchacchan/perHAPS1'));
	const PerHAPS2 = lazy(() => import('@/2_main/english/vocabulary/khongchacchan/perHAPS2'));
	const POSsibly1 = lazy(() => import('@/2_main/english/vocabulary/khongchacchan/POSsibly1'));
	const POSsibly2 = lazy(() => import('@/2_main/english/vocabulary/khongchacchan/POSsibly2'));
	const QUESTionably1 = lazy(() => import('@/2_main/english/vocabulary/khongchacchan/QUESTionably1'));
	const QUESTionably2 = lazy(() => import('@/2_main/english/vocabulary/khongchacchan/QUESTionably2'));
	const PROBably1 = lazy(() => import('@/2_main/english/vocabulary/khongchacchan/PROBably1'));
	const PROBably2 = lazy(() => import('@/2_main/english/vocabulary/khongchacchan/PROBably2'));
	const ApPARently1 = lazy(() => import('@/2_main/english/vocabulary/khongchacchan/apPARently1'));
	const ApPARently2 = lazy(() => import('@/2_main/english/vocabulary/khongchacchan/apPARently2'));

	// 14. Vocabulary - Thời gian hiện tại
	const NOW1 = lazy(() => import('@/2_main/english/vocabulary/thoigianhientai/NOW1'));
	const NOW2 = lazy(() => import('@/2_main/english/vocabulary/thoigianhientai/NOW2'));
	const ToDAY1 = lazy(() => import('@/2_main/english/vocabulary/thoigianhientai/toDAY1'));
	const ToDAY2 = lazy(() => import('@/2_main/english/vocabulary/thoigianhientai/toDAY2'));
	const CURrently1 = lazy(() => import('@/2_main/english/vocabulary/thoigianhientai/CURrently1'));
	const CURrently2 = lazy(() => import('@/2_main/english/vocabulary/thoigianhientai/CURrently2'));
	const PRESently1 = lazy(() => import('@/2_main/english/vocabulary/thoigianhientai/PRESently1'));
	const PRESently2 = lazy(() => import('@/2_main/english/vocabulary/thoigianhientai/PRESently2'));

	// 15. Vocabulary - Thời gian tương lai
	const SOON1 = lazy(() => import('@/2_main/english/vocabulary/thoigiantuonglai/SOON1'));
	const SOON2 = lazy(() => import('@/2_main/english/vocabulary/thoigiantuonglai/SOON2'));
	const ToMORrow1 = lazy(() => import('@/2_main/english/vocabulary/thoigiantuonglai/toMORrow1'));
	const ToMORrow2 = lazy(() => import('@/2_main/english/vocabulary/thoigiantuonglai/toMORrow2'));

	// 16. Vocabulary - Tính chân thành
	const SinCEREly1 = lazy(() => import('@/2_main/english/vocabulary/tinhchanthanh/sinCEREly1'));
	const SinCEREly2 = lazy(() => import('@/2_main/english/vocabulary/tinhchanthanh/sinCEREly2'));
	const HONestly1 = lazy(() => import('@/2_main/english/vocabulary/tinhchanthanh/HONestly1'));
	const HONestly2 = lazy(() => import('@/2_main/english/vocabulary/tinhchanthanh/HONestly2'));
	const FAITHfully1 = lazy(() => import('@/2_main/english/vocabulary/tinhchanthanh/FAITHfully1'));
	const FAITHfully2 = lazy(() => import('@/2_main/english/vocabulary/tinhchanthanh/FAITHfully2'));
	const Openly1 = lazy(() => import('@/2_main/english/vocabulary/tinhchanthanh/Openly1'));
	const Openly2 = lazy(() => import('@/2_main/english/vocabulary/tinhchanthanh/Openly2'));

	// 17. Vocabulary - Điểm nhấn đặc biệt
	const EsPECially1 = lazy(() => import('@/2_main/english/vocabulary/diemnhandacbiet/esPECially1'));
	const EsPECially2 = lazy(() => import('@/2_main/english/vocabulary/diemnhandacbiet/esPECially2'));
	const ParTICularly1 = lazy(() => import('@/2_main/english/vocabulary/diemnhandacbiet/parTICularly1'));
	const ParTICularly2 = lazy(() => import('@/2_main/english/vocabulary/diemnhandacbiet/parTICularly2'));

	// 18. Vocabulary - Về cơ bản
	const BAsically1 = lazy(() => import('@/2_main/english/vocabulary/vecoban/BAsically1'));
	const BAsically2 = lazy(() => import('@/2_main/english/vocabulary/vecoban/BAsically2'));

	// 19. Vocabulary - Tính hiệu quả
	const EfFECTively1 = lazy(() => import('@/2_main/english/vocabulary/tinhhieuqua/efFECTively1'));
	const EfFECTively2 = lazy(() => import('@/2_main/english/vocabulary/tinhhieuqua/efFECTively2'));
	const EfFICiently1 = lazy(() => import('@/2_main/english/vocabulary/tinhhieuqua/efFICiently1'));
	const EfFICiently2 = lazy(() => import('@/2_main/english/vocabulary/tinhhieuqua/efFICiently2'));
	const SucCESSfully1 = lazy(() => import('@/2_main/english/vocabulary/tinhhieuqua/sucCESSfully1'));
	const SucCESSfully2 = lazy(() => import('@/2_main/english/vocabulary/tinhhieuqua/sucCESSfully2'));
	const ProDUCtively1 = lazy(() => import('@/2_main/english/vocabulary/tinhhieuqua/proDUCTively1'));
	const ProDUCtively2 = lazy(() => import('@/2_main/english/vocabulary/tinhhieuqua/proDUCTively2'));

	// 20. Vocabulary - Tốc độ nhanh
	const QUICKly1 = lazy(() => import('@/2_main/english/vocabulary/tocdonhanh/QUICKly1'));
	const QUICKly2 = lazy(() => import('@/2_main/english/vocabulary/tocdonhanh/QUICKly2'));
	const RAPidly1 = lazy(() => import('@/2_main/english/vocabulary/tocdonhanh/RAPidly1'));
	const RAPidly2 = lazy(() => import('@/2_main/english/vocabulary/tocdonhanh/RAPidly2'));
	const INstantly1 = lazy(() => import('@/2_main/english/vocabulary/tocdonhanh/INstantly1'));
	const INstantly2 = lazy(() => import('@/2_main/english/vocabulary/tocdonhanh/INstantly2'));
	const SUDdenly1 = lazy(() => import('@/2_main/english/vocabulary/tocdonhanh/SUDdenly1'));
	const SUDdenly2 = lazy(() => import('@/2_main/english/vocabulary/tocdonhanh/SUDdenly2'));

	// 21. Vocabulary - Tính kiên nhẫn
	const PAtiently1 = lazy(() => import('@/2_main/english/vocabulary/tinhkiennhan/PAtiently1'));
	const PAtiently2 = lazy(() => import('@/2_main/english/vocabulary/tinhkiennhan/PAtiently2'));
	const TIRElessly1 = lazy(() => import('@/2_main/english/vocabulary/tinhkiennhan/TIRElessly1'));
	const TIRElessly2 = lazy(() => import('@/2_main/english/vocabulary/tinhkiennhan/TIRElessly2'));
	const PerSIStently1 = lazy(() => import('@/2_main/english/vocabulary/tinhkiennhan/perSISTently1'));
	const PerSIStently2 = lazy(() => import('@/2_main/english/vocabulary/tinhkiennhan/perSISTently2'));
	const STEADily1 = lazy(() => import('@/2_main/english/vocabulary/tinhkiennhan/STEADily1'));
	const STEADily2 = lazy(() => import('@/2_main/english/vocabulary/tinhkiennhan/STEADily2'));

	// 22. Vocabulary - Tính cẩn thận
	const CAREfully1 = lazy(() => import('@/2_main/english/vocabulary/tinhcanthan/CAREfully1'));
	const CAREfully2 = lazy(() => import('@/2_main/english/vocabulary/tinhcanthan/CAREfully2'));
	const MeTICulously1 = lazy(() => import('@/2_main/english/vocabulary/tinhcanthan/meTICulously1'));
	const MeTICulously2 = lazy(() => import('@/2_main/english/vocabulary/tinhcanthan/meTICulously2'));
	const CAUtiously1 = lazy(() => import('@/2_main/english/vocabulary/tinhcanthan/CAUtiously1'));
	const CAUtiously2 = lazy(() => import('@/2_main/english/vocabulary/tinhcanthan/CAUtiously2'));
	const AtTENtively1 = lazy(() => import('@/2_main/english/vocabulary/tinhcanthan/atTENtively1'));
	const AtTENtively2 = lazy(() => import('@/2_main/english/vocabulary/tinhcanthan/atTENtively2'));

	// 22. Vocabulary - Tốc độ chậm
	const SLOWly1 = lazy(() => import('@/2_main/english/vocabulary/tocdocham/SLOWly1'));
	const SLOWly2 = lazy(() => import('@/2_main/english/vocabulary/tocdocham/SLOWly2'));
	const LAzily1 = lazy(() => import('@/2_main/english/vocabulary/tocdocham/LAzily1'));
	const LAzily2 = lazy(() => import('@/2_main/english/vocabulary/tocdocham/LAzily2'));
	const GRADually1 = lazy(() => import('@/2_main/english/vocabulary/tocdocham/GRADually1'));
	const GRADually2 = lazy(() => import('@/2_main/english/vocabulary/tocdocham/GRADually2'));
	const BeLAtedly1 = lazy(() => import('@/2_main/english/vocabulary/tocdocham/beLAtedly1'));
	const BeLAtedly2 = lazy(() => import('@/2_main/english/vocabulary/tocdocham/beLAtedly2'));

	// 23. Vocabulary - Tính tích cực
	const HAPpily1 = lazy(() => import('@/2_main/english/vocabulary/tinhtichcuc/HAPpily1'));
	const HAPpily2 = lazy(() => import('@/2_main/english/vocabulary/tinhtichcuc/HAPpily2'));
	const POSitively1 = lazy(() => import('@/2_main/english/vocabulary/tinhtichcuc/POSitively1'));
	const POSitively2 = lazy(() => import('@/2_main/english/vocabulary/tinhtichcuc/POSitively2'));
	const JOYfully1 = lazy(() => import('@/2_main/english/vocabulary/tinhtichcuc/JOYfully1'));
	const JOYfully2 = lazy(() => import('@/2_main/english/vocabulary/tinhtichcuc/JOYfully2'));
	const CHEERfully1 = lazy(() => import('@/2_main/english/vocabulary/tinhtichcuc/CHEERfully1'));
	const CHEERfully2 = lazy(() => import('@/2_main/english/vocabulary/tinhtichcuc/CHEERfully2'));

	// 24. Vocabulary - Tính nhẹ nhàng
	const GENTly1 = lazy(() => import('@/2_main/english/vocabulary/tinhnhenhang/GENTly1'));
	const GENTly2 = lazy(() => import('@/2_main/english/vocabulary/tinhnhenhang/GENTly2'));
	const DELicately2 = lazy(() => import('@/2_main/english/vocabulary/tinhnhenhang/DELicately2'));
	const DELicately1 = lazy(() => import('@/2_main/english/vocabulary/tinhnhenhang/DELicately1'));
	const SOFTly1 = lazy(() => import('@/2_main/english/vocabulary/tinhnhenhang/SOFTly1'));
	const SOFTly2 = lazy(() => import('@/2_main/english/vocabulary/tinhnhenhang/SOFTly2'));
	const TENderly2 = lazy(() => import('@/2_main/english/vocabulary/tinhnhenhang/TENderly2'));
	const TENderly1 = lazy(() => import('@/2_main/english/vocabulary/tinhnhenhang/TENderly1'));


// Xuất khẩu chức năng
export default function AppRoutes(): React.JSX.Element {
	return (

	<Suspense fallback={<></>}>

		<Routes>

			<Route path="/" element={<Layout />}>

				<Route path="/:slug" element={<Posts />} />
				<Route path="/:category" element={<Posts />} />

				{/* 2_main Khai báo đường dẫn path cho Home */}
				<Route path="/" element={<Home />} />
				<Route path="/search" element={<SearchIndex />} />

				{/* 2_main Khai báo đường dẫn path cho Mr. Bee Osn */}
				<Route path="/mrbeeosn" element={<MrBeeOsn />} />
				<Route path="/about" element={<AboutIndex />} />
				<Route path="/project" element={<ProjectIndex />} />
				<Route path="/journey" element={<JourneyIndex />} />
				<Route path="/contact" element={<ContactIndex />} />

				{/* 2_main Khai báo đường dẫn path cho Bookkeeping */}

					{/* 1. Bookkeeping */}
					<Route path="/bookkeeping" element={<BookkeepingIndex />} />
					<Route path="/bookkeeping/what-is-bookkeeping?" element={<Bookkeeping />} />
					<Route path="/bookkeeping/what-is-a-bookkeeper?" element={<Bookkeeper />} />
					<Route path="/bookkeeping/what-is-accounts-receivable?" element={<AccountsReceivable />} />
					<Route path="/bookkeeping/what-is-accounts-payable?" element={<AccountsPayable />} />
					<Route path="/bookkeeping/what-is-a-journal-entry?" element={<JournalEntry />} />
					<Route path="/bookkeeping/what-is-a-general-ledger?" element={<GeneralLedger />} />
					<Route path="/bookkeeping/what-is-a-trial-balance?" element={<TrialBalance />} />
					<Route path="/bookkeeping/what-is-account-reconciliation?" element={<AccountReconciliation />} />
					
					{/* Quiz */}
					<Route path="/bookkeeping/bookkeeping-01-10" element={<Bookkeeping0110 />} />
					<Route path="/bookkeeping/bookkeeping-11-20" element={<Bookkeeping1120 />} />
					<Route path="/bookkeeping/ev-bookkeeping-Quiz" element={<EVBookkeepingQuiz />} />
					<Route path="/bookkeeping/vn-bookkeeping-Quiz" element={<VNBookkeepingQuiz />} />

				{/* 2_main Khai báo đường dẫn path cho English */}

					{/* Mr.Bee Osn English Terms */}
					<Route path="/mrbeeenglish/searching-and-clickable-dictionary" element={<SearchingAndClickableDictionary />} />

					{/* Test Tailwind */}
					<Route path="/tailwindcss/test-tailwind" element={<TestTailwind />} />
					
					{/* 1. English */}
					<Route path="/english" element={<EnglishIndex />} />
					<Route path="/english/what-is-english?" element={<English />} />
					<Route path="/english/what-is-the-english-language?" element={<TheEnglishLanguage />} />
					<Route path="/english/what-is-an-english-teacher?" element={<EnglishTeacher />} />

					{/* Quiz */}
					<Route path="/english/english-multiple-choice" element={<EnglishMultipleChoice />} />
					<Route path="/english/mixed-english-grammar-&-vocabulary" element={<MixedEnglishGrammarAndVocabulary />} />


					{/* IELTS */}
					<Route path="/english/ielts-questions" element={<IELTSQuestions />} />

					{/* TOEIC */}
					<Route path="/english/toeic-practice" element={<TOEICPractice />} />

					{/* Paraphrasing Techniques Quiz */}
					<Route path="/english/paraphrasing-techniques-quiz" element={<ParaphrasingTechniquesQuiz />} />
					<Route path="/english/ev-paraphrasing-techniques-quiz" element={<EVParaphrasingTechniquesQuiz />} />

					{/*  */}
					<Route path="/english/LIFO-method" element={<LIFOMethod />} />
					<Route path="/english/translating" element={<Translating />} />

					
					
					{/* Dictation Exercise */}
					<Route path="/dictation" element={<DictationIndex />} />

					{/* Dictation */}
					<Route path="/dictation/dictation-exercise" element={<DictationExercise />} />

					{/* Numbers */}
					<Route path="/dictation/numbers-exercise-01-10" element={<NumbersExercise0110 />} />
					<Route path="/dictation/numbers-exercise-11-20" element={<NumbersExercise1120 />} />
					<Route path="/dictation/numbers-exercise-00-100" element={<NumbersExercise00100 />} />
					<Route path="/dictation/numbers-exercise-100-1000" element={<NumbersExercise1001000 />} />

					{/* Colors */}
					<Route path="/dictation/colors-exercise-01-12" element={<ColorsExercise0112 />} />
					

		

					{/* 2. Grammar */}
					<Route path="/grammar" element={<GrammarIndex />} />
					<Route path="/grammar/what-is-an-adverb?" element={<Adverb />} />
					<Route path="/grammar/what-is-a-verb?" element={<Verb />} />
					<Route path="/grammar/what-is-an-adjective?" element={<Adjective />} />
					<Route path="/grammar/what-is-a-noun?" element={<Noun />} />
					<Route path="/grammar/Verb-add-S" element={<VerbsAddS />} />
					<Route path="/grammar/verb-&-S" element={<VerbAndS />} />
					<Route path="/grammar/verb-&-object" element={<VerbAndObject />} />
					<Route path="/grammar/6-element-formula" element={<The6ElementFormula />} />
					<Route path="/grammar/content-clauses" element={<ContentClauses />} />
					<Route path="/grammar/tenses-chart" element={<TensesChart />} />
					<Route path="/grammar/verb-forms" element={<VerbForms />} />
					<Route path="/grammar/6-types-of-verbs" element={<SixTypesofVerbs />} />
					<Route path="/grammar/present-perfect" element={<PREsentPERfect />} />

					{/* Adj */}
					<Route path="/grammar/recognizing-adjectives" element={<RecognizingADjectives />} />
					<Route path="/grammar/the-adjective-trap" element={<TheAdjectiveTrap />} />

					{/* Modern Grammar */}
					<Route path="/grammar/preposition-phrase" element={<PrepositionPhrase />} />
					<Route path="/grammar/modern-grammar" element={<ModernGrammar />} />
					<Route path="/grammar/phrase-vs-clause" element={<PhrasevsClause />} />
					<Route path="/grammar/predicator-&-adjunct" element={<PredicatorAndAdjunct />} />
					<Route path="/grammar/verb-&-predicator" element={<VerbAndPredicator />} />
					<Route path="/grammar/forms-of-the-verb" element={<FormsOFfTheVerb />} />
					<Route path="/grammar/cambridge-2002-framework" element={<Cambridge2002Framework />} />
					<Route path="/grammar/complements" element={<Complements />} />
					<Route path="/grammar/phrases" element={<Phrases />} />
					<Route path="/grammar/catenative-constructions" element={<CatenativeConstructions />} />
					<Route path="/grammar/prepositions-&-to" element={<PrepositionsAndTo />} />
					

					{/* Bookkeeping Verb Forms */}
					<Route path="/grammar/bookkeeping-verb-forms-01-10" element={<VerbFormsB0110 />} />

					
					
					{/* Phrasal Verb Forms */}
					<Route path="/grammar/phrasal-verb-forms-01-10" element={<PhrasalVerbForms0110 />} />
					<Route path="/grammar/phrasal-verb-forms-11-20" element={<PhrasalVerbForms1120 />} />
					
					{/* Verb Forms */}
					<Route path="/grammar/verb-forms-01-10" element={<VerbForms0110 />} />
					<Route path="/grammar/verb-forms-11-20" element={<VerbForms1120 />} />
					<Route path="/grammar/verb-forms-21-30" element={<VerbForms2130 />} />

					
					
					{/* Quiz */}
					<Route path="/grammar/grammar-quiz" element={<GrammarQuiz />} />
					<Route path="/grammar/grammar-quiz-2" element={<GrammarQuiz2 />} />
					<Route path="/grammar/ev-grammar-quiz" element={<EVGrammarQuiz />} />
					<Route path="/grammar/ev-grammar-quiz-2" element={<EVGrammarQuiz2 />} />

					{/* Auxiliary Verbs */}
					<Route path="/grammar/en-auxiliary-verbs-quiz" element={<ENAuxiliaryVerbsQuiz />} />
					<Route path="/grammar/ev-auxiliary-verbs-quiz" element={<EVAuxiliaryVerbsQuiz />} />
					<Route path="/grammar/en-primary-auxiliary-verbs-quiz" element={<ENPrimaryAuxiliaryVerbsQuiz />} />
					<Route path="/grammar/ev-primary-auxiliary-verbs-quiz" element={<EVPrimaryAuxiliaryVerbsQuiz />} />

					{/* Tenses */}
					<Route path="/grammar/english-tenses-quiz" element={<EnglishTensesQuiz />} />
					<Route path="/grammar/ev-english-tenses-quiz" element={<EVEnglishTensesQuiz />} />

					{/* Singular and Plural Verbs */}
					<Route path="/grammar/singular-and-plural-verbs-quiz" element={<SingularPluralVerbsQuiz />} />
					<Route path="/grammar/ev-singular-and-plural-verbs-quiz" element={<EVSingularPluralVerbsQuiz />} />

					{/* Singular Plural Nouns Quiz */}
					<Route path="/grammar/singular-and-plural-nouns-quiz" element={<SingularPluralNounsQuiz />} />
					<Route path="/grammar/ev-singular-and-plural-nouns-quiz" element={<EVSingularPluralNounsQuiz />} />

					{/* Prepositions Quiz */}
					<Route path="/grammar/prepositions-quiz" element={<PrepositionsQuiz />} />
					<Route path="/grammar/ev-prepositions-quiz" element={<EVPrepositionsQuiz />} />

					{/* Subject-Verb Agreement */}
					<Route path="/grammar/subject-verb-quiz" element={<SubjectVerbQuiz />} />
					<Route path="/grammar/ev-subject-verb-quiz" element={<EVSubjectVerbQuiz />} />

					{/* S And Es In Nouns Verbs */}
					<Route path="/grammar/s-and-es-quiz" element={<SAndEsInNounsVerbsQuiz />} />
					<Route path="/grammar/ev-s-and-es-quiz" element={<EVSAndEsInNounsVerbsQuiz />} />

					{/* Articles Quiz */}
					<Route path="/grammar/articles-quiz" element={<ArticlesQuiz />} />
					<Route path="/grammar/ev-articles-quiz" element={<EVArticlesQuiz />} />


					{/* Phrasal Verbs */}
					<Route path="/grammar/phrasal-Verbs-quiz" element={<PhrasalVerbsQuiz />} />
					<Route path="/grammar/ev-phrasal-Verbs-quiz" element={<EVPhrasalVerbsQuiz />} />

					{/* Gerunds and Infinitives */}
					<Route path="/grammar/gerunds-and-infinitives-quiz" element={<GerundsAndInfinitivesQuiz />} />
					<Route path="/grammar/ev-gerunds-and-infinitives-quiz" element={<EVGerundsAndInfinitivesQuiz />} />

					{/* DC Quiz */}
					<Route path="/grammar/dc-quiz" element={<DCQuiz />} />
					<Route path="/grammar/adjective-clauses-quiz" element={<AdjectiveClausesQuiz />} />
					<Route path="/grammar/adverb-clauses-quiz" element={<AdverbClausesQuiz />} />
					<Route path="/grammar/noun-clauses-quiz" element={<NounClausesQuiz />} />
					<Route path="/grammar/ev-dc-quiz" element={<EVDCQuiz />} />
					<Route path="/grammar/ev-adjective-clauses-quiz" element={<EVAdjectiveClausesQuiz />} />
					<Route path="/grammar/ev-adverb-clauses-quiz" element={<EVAdverbClausesQuiz />} />
					<Route path="/grammar/ev-noun-clauses-quiz" element={<EVNounClausesQuiz />} />

					
					{/* 3. Pronunciation */}
					<Route path="/pronunciation" element={<PronunciationIndex />} />
					<Route path="/pronunciation/what-is-pronunciation?" element={<Pronunciation />} />
					<Route path="/pronunciation/what-is-IPA?" element={<IPA />} />
					<Route path="/pronunciation/unstressed-words" element={<UnstressedWords />} />
					<Route path="/pronunciation/5-vowel-system" element={<VowelSystem />} />
					<Route path="/pronunciation/closed-and-open-syllables" element={<ClosedAndOpenSyllables />} />
					<Route path="/pronunciation/ED-sounds" element={<EDSounds />} />
					<Route path="/pronunciation/schwa" element={<Schwa />} />
					<Route path="/pronunciation/ban-chat-am-schwa" element={<BanChatAmSchwa />} />
					<Route path="/pronunciation/flat-a-and-deep-a" element={<FlatAandDeepA />} />

					<Route path="/pronunciation/COMmenter" element={<COMmenter />} />
					<Route path="/pronunciation/connoisSEUR" element={<ConnoisSEUR />} />
					
					
					{/* 4. Tiếng Anh */}
					<Route path="/tieng-anh" element={<TiengAnhIndex />} />
					<Route path="/tieng-anh/he-thong-7-dau-phu-phien-am-tieng-anh-1" element={<BayDauPhuPhienAmTiengAnh1 />} />
					<Route path="/tieng-anh/he-thong-7-dau-phu-phien-am-tieng-anh-2" element={<BayDauPhuPhienAmTiengAnh2 />} />
					<Route path="/tieng-anh/nguyen-am-don" element={<NguyenAmDon />} />
					<Route path="/tieng-anh/nguyen-am-doi" element={<NguyenAmDoi />} />

					<Route path="/tieng-anh/what-is-an-english-teacher" element={<GiaoVienTiengAnh />} />

					<Route path="/tieng-anh/6-dang-hanh-dong-2" element={<SauDangHanhDong2 />} />

					<Route path="/tieng-anh/gerunds-and-infinitives" element={<GerundsAndInfinitives />} />

					<Route path="/tieng-anh/bi-mat-ve-tu-duy-ngon-ngu-1" element={<BiMatVeTuDuyNgonNgu1 />} />
					<Route path="/tieng-anh/bi-mat-ve-tu-duy-ngon-ngu-2" element={<BiMatVeTuDuyNgonNgu2 />} />
					<Route path="/tieng-anh/bi-mat-ve-tu-duy-ngon-ngu-3" element={<BiMatVeTuDuyNgonNgu3 />} />

					<Route path="/tieng-anh/tiered-structure-1" element={<EmBEDdedStructure1 />} />
					
					<Route path="/tieng-anh/nine-box-1" element={<NineBox1 />} />
					
					<Route path="/tieng-anh/s-v-1" element={<SV1 />} />
					<Route path="/tieng-anh/s-v-2" element={<SV2 />} />
					<Route path="/tieng-anh/s-v-3" element={<SV3 />} />
					<Route path="/tieng-anh/s-v-4" element={<SV4 />} />
					<Route path="/tieng-anh/s-v-5" element={<SV5 />} />
					<Route path="/tieng-anh/s-v-6" element={<SV6 />} />
					<Route path="/tieng-anh/s-v-7" element={<SV7 />} />
					<Route path="/tieng-anh/s-v-8" element={<SV8 />} />
					<Route path="/tieng-anh/s-v-9" element={<SV9 />} />
					
					<Route path="/tieng-anh/super-words-1" element={<SuperWords1 />} />
					<Route path="/tieng-anh/super-words-2" element={<SuperWords2 />} />
					<Route path="/tieng-anh/super-words-3" element={<SuperWords3 />} />
					<Route path="/tieng-anh/super-words-4" element={<SuperWords4 />} />
					<Route path="/tieng-anh/super-words-5" element={<SuperWords5 />} />
					<Route path="/tieng-anh/super-words-6" element={<SuperWords6 />} />
					<Route path="/tieng-anh/super-words-7" element={<SuperWords7 />} />
					<Route path="/tieng-anh/super-words-8" element={<SuperWords8 />} />
					<Route path="/tieng-anh/super-words-9" element={<SuperWords9 />} />
					
					<Route path="/tieng-anh/three-dc-1" element={<ThreeDC1 />} />
					<Route path="/tieng-anh/three-dc-2" element={<ThreeDC2 />} />
					<Route path="/tieng-anh/three-dc-3" element={<ThreeDC3 />} />
					<Route path="/tieng-anh/three-dc-4" element={<ThreeDC4 />} />
					<Route path="/tieng-anh/three-dc-5" element={<ThreeDC5 />} />
					<Route path="/tieng-anh/three-dc-6" element={<ThreeDC6 />} />
					<Route path="/tieng-anh/three-dc-7" element={<ThreeDC7 />} />
					<Route path="/tieng-anh/three-dc-8" element={<ThreeDC8 />} />
					<Route path="/tieng-anh/three-dc-9" element={<ThreeDC9 />} />

					<Route path="/tieng-anh/adj-placement-1" element={<AdjPlacement1 />} />
					<Route path="/tieng-anh/adj-placement-2" element={<AdjPlacement2 />} />
					<Route path="/tieng-anh/adj-placement-3" element={<AdjPlacement3 />} />
					<Route path="/tieng-anh/adj-placement-4" element={<AdjPlacement4 />} />
					<Route path="/tieng-anh/adj-placement-5" element={<AdjPlacement5 />} />
					<Route path="/tieng-anh/adj-placement-6" element={<AdjPlacement6 />} />
					<Route path="/tieng-anh/adj-placement-7" element={<AdjPlacement7 />} />
					<Route path="/tieng-anh/adj-placement-8" element={<AdjPlacement8 />} />
					<Route path="/tieng-anh/adj-placement-9" element={<AdjPlacement9 />} />

					<Route path="/tieng-anh/lego-assembly-1" element={<LegoAssembly1 />} />
					<Route path="/tieng-anh/lego-assembly-2" element={<LegoAssembly2 />} />
					<Route path="/tieng-anh/lego-assembly-3" element={<LegoAssembly3 />} />
					<Route path="/tieng-anh/lego-assembly-4" element={<LegoAssembly4 />} />
					<Route path="/tieng-anh/lego-assembly-5" element={<LegoAssembly5 />} />
					<Route path="/tieng-anh/lego-assembly-6" element={<LegoAssembly6 />} />
					<Route path="/tieng-anh/lego-assembly-7" element={<LegoAssembly7 />} />
					<Route path="/tieng-anh/lego-assembly-8" element={<LegoAssembly8 />} />
					<Route path="/tieng-anh/lego-assembly-9" element={<LegoAssembly9 />} />
					
					<Route path="/tieng-anh/dependent-clause-1" element={<DependentClause1 />} />
					<Route path="/tieng-anh/dependent-clause-2" element={<DependentClause2 />} />
					<Route path="/tieng-anh/dependent-clause-3" element={<DependentClause3 />} />
					<Route path="/tieng-anh/dependent-clause-4" element={<DependentClause4 />} />
					<Route path="/tieng-anh/dependent-clause-5" element={<DependentClause5 />} />
					<Route path="/tieng-anh/dependent-clause-6" element={<DependentClause6 />} />
					<Route path="/tieng-anh/dependent-clause-7" element={<DependentClause7 />} />
					<Route path="/tieng-anh/dependent-clause-8" element={<DependentClause8 />} />
					<Route path="/tieng-anh/dependent-clause-9" element={<DependentClause9 />} />

					<Route path="/tieng-anh/sentence-variety-1" element={<SentenceVariety1 />} />
					<Route path="/tieng-anh/sentence-variety-2" element={<SentenceVariety2 />} />
					<Route path="/tieng-anh/sentence-variety-3" element={<SentenceVariety3 />} />
					<Route path="/tieng-anh/sentence-variety-4" element={<SentenceVariety4 />} />
					<Route path="/tieng-anh/sentence-variety-5" element={<SentenceVariety5 />} />
					<Route path="/tieng-anh/sentence-variety-6" element={<SentenceVariety6 />} />
					<Route path="/tieng-anh/sentence-variety-7" element={<SentenceVariety7 />} />
					<Route path="/tieng-anh/sentence-variety-8" element={<SentenceVariety8 />} />
					<Route path="/tieng-anh/sentence-variety-9" element={<SentenceVariety9 />} />


					<Route path="/tieng-anh/SVOMPT-1" element={<SVOMPT1 />} />
					<Route path="/tieng-anh/SVOMPT-2" element={<SVOMPT2 />} />
					<Route path="/tieng-anh/SVOMPT-3" element={<SVOMPT3 />} />
					<Route path="/tieng-anh/SVOMPT-4" element={<SVOMPT4 />} />
					<Route path="/tieng-anh/SVOMPT-5" element={<SVOMPT5 />} />
					<Route path="/tieng-anh/SVOMPT-6" element={<SVOMPT6 />} />
					<Route path="/tieng-anh/SVOMPT-7" element={<SVOMPT7 />} />
					<Route path="/tieng-anh/SVOMPT-8" element={<SVOMPT8 />} />

					<Route path="/tieng-anh/think-straight-flow-fast-1" element={<ThinkStraightFlowFast1 />} />
					<Route path="/tieng-anh/think-straight-flow-fast-2" element={<ThinkStraightFlowFast2 />} />
					<Route path="/tieng-anh/think-straight-flow-fast-3" element={<ThinkStraightFlowFast3 />} />
					<Route path="/tieng-anh/think-straight-flow-fast-4" element={<ThinkStraightFlowFast4 />} />
					<Route path="/tieng-anh/think-straight-flow-fast-5" element={<ThinkStraightFlowFast5 />} />
					<Route path="/tieng-anh/think-straight-flow-fast-6" element={<ThinkStraightFlowFast6 />} />
					<Route path="/tieng-anh/think-straight-flow-fast-7" element={<ThinkStraightFlowFast7 />} />
					<Route path="/tieng-anh/think-straight-flow-fast-8" element={<ThinkStraightFlowFast8 />} />

					<Route path="/tieng-anh/the-beauty-of-the-girl-1" element={<TheBeautyOfTheGirl1 />} />
					<Route path="/tieng-anh/the-beauty-of-the-girl-2" element={<TheBeautyOfTheGirl2 />} />
					<Route path="/tieng-anh/the-beauty-of-the-girl-3" element={<TheBeautyOfTheGirl3 />} />
					<Route path="/tieng-anh/the-beauty-of-the-girl-4" element={<TheBeautyOfTheGirl4 />} />
					<Route path="/tieng-anh/the-beauty-of-the-girl-5" element={<TheBeautyOfTheGirl5 />} />


					<Route path="/tieng-anh/5-dang-dong-tu-vang-rong-2" element={<NamDangDongTuVangRong2 />} />
					<Route path="/tieng-anh/5-dang-dong-tu-vang-rong-1" element={<NamDangDongTuVangRong1 />} />

					<Route path="/tieng-anh/huong-dan-dich-cum-danh-tu-tieng-anh" element={<DichCumDanhTuTiengAnh />} />
					<Route path="/tieng-anh/huong-dan-dich-cum-dong-tu-tieng-anh" element={<DichCumDongTuTiengAnh />} />
					<Route path="/tieng-anh/huong-dan-dich-cau-hoi-tieng-anh" element={<DichCauHoiTiengAnh />} />

					<Route path="/tieng-anh/huong-dan-viet-cum-danh-tu-tieng-anh" element={<VietCumDanhTuTiengAnh />} />
					<Route path="/tieng-anh/huong-dan-viet-cum-dong-tu-tieng-anh" element={<VietCumDongTuTiengAnh />} />

					<Route path="/tieng-anh/huong-dan-sap-xep-cum-danh-tu-tieng-anh" element={<SapXepCumDanhTuTiengAnh />} />
					<Route path="/tieng-anh/huong-dan-sap-xep-cum-dong-tu-tieng-anh" element={<SapXepCumDongTuTiengAnh />} />

					<Route path="/tieng-anh/huong-dan-nhan-dien-cum-danh-tu-tieng-anh" element={<NhanDienCumDanhTuTiengAnh />} />
					<Route path="/tieng-anh/huong-dan-nhan-dien-cum-dong-tu-tieng-anh" element={<NhanDienCumDongTuTiengAnh />} />

					<Route path="/tieng-anh/dich-cau-tieng-viet-sang-tieng-anh" element={<DichCauTiengVietSangTiengAnh />} />

					<Route path="/tieng-anh/phan-tich-cau-tieng-anh" element={<PhanTichCauTiengAnh />} />
					<Route path="/tieng-anh/nho-12-thoi-gian-hanh-dong-tieng-anh" element={<Nho12ThoiGianHanhDong />} />
					<Route path="/tieng-anh/thoi-gian-hanh-dong-tieng-anh" element={<ThiTiengAnh />} />
					<Route path="/tieng-anh/thoi-gian-hanh-dong-tieng-anh" element={<ThiTiengAnh />} />
					
					
					<Route path="/tieng-anh/meo-hay-de-viet-tieng-anh-muot-ma-hon" element={<VietTiengAnhMuotMaHon />} />

					
					<Route path="/tieng-anh/the-adjective-head-first" element={<TheAdjectiveHeadFirst />} />


					<Route path="/tieng-anh/irregular-verbs" element={<IrregularVerbs />} />
					<Route path="/tieng-anh/phrasal-verbs" element={<PhrasalVerbs />} />


					{/* Vocabulary */}
					<Route path="/vocabulary" element={<VocabularyIndex />} />

		
					{/* 1. Vocabulary - Nouns */}
					<Route path="/vocabulary/fruits" element={<Fruits />} />
					<Route path="/vocabulary/vegetables" element={<Vegetables />} />
					<Route path="/vocabulary/vietnamese-fruits" element={<VietnameseFruits />} />
					<Route path="/vocabulary/vietnamese-vegetables" element={<VietnameseVegetables />} />



					{/* 1. Vocabulary - Verbs */}
					<Route path="/vocabulary/READ" element={<READ />} />
					<Route path="/vocabulary/CLEAR" element={<CLEAR />} />
					<Route path="/vocabulary/reSPOND" element={<ReSPOND />} />
					<Route path="/vocabulary/creATE" element={<CreATE />} />
					




					{/* 1. Vocabulary - Adjectives */}
					<Route path="/vocabulary/BEAUtiful" element={<BEAUtiful />} />
					<Route path="/vocabulary/atTRACtive" element={<AtTRACtive />} />
					<Route path="/vocabulary/grateful" element={<GRATEful />} />



					{/* 1. Vocabulary - DC */}

					
					
					<Route path="/vocabulary/when" element={<When />} />
					<Route path="/vocabulary/if" element={<If />} />
					<Route path="/vocabulary/although" element={<Although />} />
					<Route path="/vocabulary/because" element={<Because />} />
					
					
					


					{/* 5. Vocabulary - Tính chính xác */}
					<Route path="/vocabulary/ACcurately-1" element={<ACcurately1 />} />
					<Route path="/vocabulary/ACcurately-2" element={<ACcurately2 />} />
					<Route path="/vocabulary/preCISEly-1" element={<PreCISEly1 />} />
					<Route path="/vocabulary/preCISEly-2" element={<PreCISEly2 />} />
					<Route path="/vocabulary/corRECTly-1" element={<CorRECTly1 />} />
					<Route path="/vocabulary/corRECTly-2" element={<CorRECTly2 />} />
					<Route path="/vocabulary/eXACTly-1" element={<ExACTly1 />} />
					<Route path="/vocabulary/eXACTly-2" element={<ExACTly2 />} />

					{/* 5. Vocabulary - Tính tỉ mỉ */}
					<Route path="/vocabulary/PAINstakingly-1" element={<PAINstakingly1 />} />
					<Route path="/vocabulary/PAINstakingly-2" element={<PAINstakingly2 />} />
					<Route path="/vocabulary/THORoughly-1" element={<THORoughly1 />} />
					<Route path="/vocabulary/THORoughly-2" element={<THORoughly2 />} />
					<Route path="/vocabulary/DILiGENTly-1" element={<DILigently1 />} />
					<Route path="/vocabulary/DILiGENTly-2" element={<DILigently2 />} />
					<Route path="/vocabulary/SCRUpulously-1" element={<SCRUpulously1 />} />
					<Route path="/vocabulary/SCRUpulously-2" element={<SCRUpulously2 />} />

					{/* 5. Vocabulary - Tính rõ ràng */}
					<Route path="/vocabulary/CLEARly-1" element={<CLEARly1 />} />
					<Route path="/vocabulary/CLEARly-2" element={<CLEARly2 />} />
					<Route path="/vocabulary/OBviously-1" element={<OBviously1 />} />
					<Route path="/vocabulary/OBviously-2" element={<OBviously2 />} />
					<Route path="/vocabulary/EVidently-1" element={<EVidently1 />} />
					<Route path="/vocabulary/EVidently-2" element={<EVidently2 />} />
					<Route path="/vocabulary/VISibly-1" element={<VISibly1 />} />
					<Route path="/vocabulary/VISibly-2" element={<VISibly2 />} />

					{/* 6. Vocabulary - Tính xác thực */}
					<Route path="/vocabulary/ACtually-1" element={<ACtually1 />} />
					<Route path="/vocabulary/ACtually-2" element={<ACtually2 />} />
					<Route path="/vocabulary/TRUly-1" element={<TRUly1 />} />
					<Route path="/vocabulary/TRUly-2" element={<TRUly2 />} />
					<Route path="/vocabulary/REally-1" element={<REally1 />} />
					<Route path="/vocabulary/REally-2" element={<REally2 />} />
					<Route path="/vocabulary/GENuinely-1" element={<GENuinely1 />} />
					<Route path="/vocabulary/GENuinely-2" element={<GENuinely2 />} />

					{/* 7. Vocabulary - Tính chắc chắn */}
					<Route path="/vocabulary/CERtainly-1" element={<CERtainly1 />} />
					<Route path="/vocabulary/CERtainly-2" element={<CERtainly2 />} />
					<Route path="/vocabulary/DEFinitely-1" element={<DEFinitely1 />} />
					<Route path="/vocabulary/DEFinitely-2" element={<DEFinitely2 />} />
					<Route path="/vocabulary/ABsolutely-1" element={<AbsoLUTEly1 />} />
					<Route path="/vocabulary/ABsolutely-2" element={<AbsoLUTEly2 />} />
					<Route path="/vocabulary/SUREly-1" element={<SUREly1 />} />
					<Route path="/vocabulary/SUREly-2" element={<SUREly2 />} />

					{/* 8. Vocabulary - Thời gian lặp lại */}
					<Route path="/vocabulary/aGAIN-1" element={<AGAIN1 />} />
					<Route path="/vocabulary/aGAIN-2" element={<AGAIN2 />} />
					<Route path="/vocabulary/OFten-1" element={<OFten1 />} />
					<Route path="/vocabulary/OFten-2" element={<OFten2 />} />
					<Route path="/vocabulary/rePEATedly-1" element={<RePEATedly1 />} />
					<Route path="/vocabulary/rePEATedly-2" element={<RePEATedly2 />} />
					<Route path="/vocabulary/FREquently-1" element={<FREquently1 />} />
					<Route path="/vocabulary/FREquently-2" element={<FREquently2 />} />
					<Route path="/vocabulary/Usually-1" element={<Usually1 />} />
					<Route path="/vocabulary/Usually-2" element={<Usually2 />} />

					{/* 9. Vocabulary - Tính hiếm */}
					<Route path="/vocabulary/SELdom-1" element={<SELdom1 />} />
					<Route path="/vocabulary/SELdom-2" element={<SELdom2 />} />
					<Route path="/vocabulary/SOMEtimes-1" element={<SOMEtimes1 />} />
					<Route path="/vocabulary/SOMEtimes-2" element={<SOMEtimes2 />} />
					<Route path="/vocabulary/RAREly-1" element={<RAREly1 />} />
					<Route path="/vocabulary/RAREly-2" element={<RAREly2 />} />
					<Route path="/vocabulary/ocCAsionally-1" element={<OcCAsionally1 />} />
					<Route path="/vocabulary/ocCAsionally-2" element={<OcCAsionally2 />} />

					{/* 10. Vocabulary - Tính liên tục */}
					<Route path="/vocabulary/ALways-1" element={<ALways1 />} />
					<Route path="/vocabulary/ALways-2" element={<ALways2 />} />
					<Route path="/vocabulary/YES-1" element={<YES1 />} />
					<Route path="/vocabulary/YES-2" element={<YES2 />} />
					<Route path="/vocabulary/EVer-1" element={<EVer1 />} />
					<Route path="/vocabulary/EVer-2" element={<EVer2 />} />

					{/* 11. Vocabulary - Tính không liên tục */}
					<Route path="/vocabulary/NO-1" element={<NO1 />} />
					<Route path="/vocabulary/NO-2" element={<NO2 />} />
					<Route path="/vocabulary/NOT-1" element={<NOT1 />} />
					<Route path="/vocabulary/NOT-2" element={<NOT2 />} />
					<Route path="/vocabulary/NEVer-1" element={<NEVer1 />} />
					<Route path="/vocabulary/NEVer-2" element={<NEVer2 />} />

					{/* 12. Vocabulary - Mức độ cao */}
					<Route path="/vocabulary/SO-1" element={<SO1 />} />
					<Route path="/vocabulary/SO-2" element={<SO2 />} />
					<Route path="/vocabulary/VERy-1" element={<VERy1 />} />
					<Route path="/vocabulary/VERy-2" element={<VERy2 />} />
					<Route path="/vocabulary/exTREMEly-1" element={<ExTREMEly1 />} />
					<Route path="/vocabulary/exTREMEly-2" element={<ExTREMEly2 />} />
					<Route path="/vocabulary/HIGHly-1" element={<HIGHly1 />} />
					<Route path="/vocabulary/HIGHly-2" element={<HIGHly2 />} />
					<Route path="/vocabulary/GREATly-1" element={<GREATly1 />} />
					<Route path="/vocabulary/GREATly-2" element={<GREATly2 />} />

					{/* 13. Vocabulary - Không chắc chắn */}
					<Route path="/vocabulary/MAYbe-1" element={<MAYbe1 />} />
					<Route path="/vocabulary/MAYbe-2" element={<MAYbe2 />} />
					<Route path="/vocabulary/perHAPS-1" element={<PerHAPS1 />} />
					<Route path="/vocabulary/perHAPS-2" element={<PerHAPS2 />} />
					<Route path="/vocabulary/POSsibly-1" element={<POSsibly1 />} />
					<Route path="/vocabulary/POSsibly-2" element={<POSsibly2 />} />
					<Route path="/vocabulary/QUESTionably-1" element={<QUESTionably1 />} />
					<Route path="/vocabulary/QUESTionably-2" element={<QUESTionably2 />} />
					<Route path="/vocabulary/PROBably-1" element={<PROBably1 />} />
					<Route path="/vocabulary/PROBably-2" element={<PROBably2 />} />
					<Route path="/vocabulary/apPARently-1" element={<ApPARently1 />} />
					<Route path="/vocabulary/apPARently-2" element={<ApPARently2 />} />

					{/* 14. Vocabulary - Thời gian hiện tại */}
					<Route path="/vocabulary/NOW-1" element={<NOW1 />} />
					<Route path="/vocabulary/NOW-2" element={<NOW2 />} />
					<Route path="/vocabulary/toDAY-1" element={<ToDAY1 />} />
					<Route path="/vocabulary/toDAY-2" element={<ToDAY2 />} />
					<Route path="/vocabulary/CURrently-1" element={<CURrently1 />} />
					<Route path="/vocabulary/CURrently-2" element={<CURrently2 />} />
					<Route path="/vocabulary/PRESently-1" element={<PRESently1 />} />
					<Route path="/vocabulary/PRESently-2" element={<PRESently2 />} />

					{/* 15. Vocabulary - Thời gian tương lai */}
					<Route path="/vocabulary/SOON-1" element={<SOON1 />} />
					<Route path="/vocabulary/SOON-2" element={<SOON2 />} />
					<Route path="/vocabulary/toMORrow-1" element={<ToMORrow1 />} />
					<Route path="/vocabulary/toMORrow-2" element={<ToMORrow2 />} />

					{/* 16. Vocabulary - Tính chân thành */}
					<Route path="/vocabulary/sinCEREly-1" element={<SinCEREly1 />} />
					<Route path="/vocabulary/sinCEREly-2" element={<SinCEREly2 />} />
					<Route path="/vocabulary/HONestly-1" element={<HONestly1 />} />
					<Route path="/vocabulary/HONestly-2" element={<HONestly2 />} />
					<Route path="/vocabulary/FAITHfully-1" element={<FAITHfully1 />} />
					<Route path="/vocabulary/FAITHfully-2" element={<FAITHfully2 />} />
					<Route path="/vocabulary/Openly-1" element={<Openly1 />} />
					<Route path="/vocabulary/Openly-2" element={<Openly2 />} />

					{/* 17. Vocabulary - Điểm nhấn đặc biệt */}
					<Route path="/vocabulary/esPECially-1" element={<EsPECially1 />} />
					<Route path="/vocabulary/esPECially-2" element={<EsPECially2 />} />
					<Route path="/vocabulary/parTICularly-1" element={<ParTICularly1 />} />
					<Route path="/vocabulary/parTICularly-2" element={<ParTICularly2 />} />

					{/* 18. Vocabulary - Về cơ bản */}
					<Route path="/vocabulary/BAsically-1" element={<BAsically1 />} />
					<Route path="/vocabulary/BAsically-2" element={<BAsically2 />} />

					{/* 19. Vocabulary - Tính hiệu quả */}
					<Route path="/vocabulary/efFECTively-1" element={<EfFECTively1 />} />
					<Route path="/vocabulary/efFECTively-2" element={<EfFECTively2 />} />
					<Route path="/vocabulary/efFICiently-1" element={<EfFICiently1 />} />
					<Route path="/vocabulary/efFICiently-2" element={<EfFICiently2 />} />
					<Route path="/vocabulary/sucCESSfully-1" element={<SucCESSfully1 />} />
					<Route path="/vocabulary/sucCESSfully-2" element={<SucCESSfully2 />} />
					<Route path="/vocabulary/proDUCTively-1" element={<ProDUCtively1 />} />
					<Route path="/vocabulary/proDUCTively-2" element={<ProDUCtively2 />} />

					{/* 20. Vocabulary - Tốc độ nhanh */}
					<Route path="/vocabulary/QUICKly-1" element={<QUICKly1 />} />
					<Route path="/vocabulary/QUICKly-2" element={<QUICKly2 />} />
					<Route path="/vocabulary/RAPidly-1" element={<RAPidly1 />} />
					<Route path="/vocabulary/RAPidly-2" element={<RAPidly2 />} />
					<Route path="/vocabulary/INstantly-1" element={<INstantly1 />} />
					<Route path="/vocabulary/INstantly-2" element={<INstantly2 />} />
					<Route path="/vocabulary/SUDdenly-1" element={<SUDdenly1 />} />
					<Route path="/vocabulary/SUDdenly-2" element={<SUDdenly2 />} />

					{/* 21. Vocabulary - Tính kiên nhẫn */}
					<Route path="/vocabulary/PAtiently-1" element={<PAtiently1 />} />
					<Route path="/vocabulary/PAtiently-2" element={<PAtiently2 />} />
					<Route path="/vocabulary/TIRElessly-1" element={<TIRElessly1 />} />
					<Route path="/vocabulary/TIRElessly-2" element={<TIRElessly2 />} />
					<Route path="/vocabulary/perSISTently-1" element={<PerSIStently1 />} />
					<Route path="/vocabulary/perSISTently-2" element={<PerSIStently2 />} />
					<Route path="/vocabulary/STEADily-1" element={<STEADily1 />} />
					<Route path="/vocabulary/STEADily-2" element={<STEADily2 />} />

					{/* 22. Vocabulary - Tính cẩn thận */}
					<Route path="/vocabulary/CAREfully-1" element={<CAREfully1 />} />
					<Route path="/vocabulary/CAREfully-2" element={<CAREfully2 />} />
					<Route path="/vocabulary/meTICulously-1" element={<MeTICulously1 />} />
					<Route path="/vocabulary/meTICulously-2" element={<MeTICulously2 />} />
					<Route path="/vocabulary/CAUtiously-1" element={<CAUtiously1 />} />
					<Route path="/vocabulary/CAUtiously-2" element={<CAUtiously2 />} />
					<Route path="/vocabulary/atTENtively-1" element={<AtTENtively1 />} />
					<Route path="/vocabulary/atTENtively-2" element={<AtTENtively2 />} />

					{/* 22. Vocabulary - Tốc độ chậm */}
					<Route path="/vocabulary/SLOWly-1" element={<SLOWly1 />} />
					<Route path="/vocabulary/SLOWly-2" element={<SLOWly2 />} />
					<Route path="/vocabulary/LAzily-1" element={<LAzily1 />} />
					<Route path="/vocabulary/LAzily-2" element={<LAzily2 />} />
					<Route path="/vocabulary/GRADually-1" element={<GRADually1 />} />
					<Route path="/vocabulary/GRADually-2" element={<GRADually2 />} />
					<Route path="/vocabulary/beLAtedly-1" element={<BeLAtedly1 />} />
					<Route path="/vocabulary/beLAtedly-2" element={<BeLAtedly2 />} />

					{/* 23. Vocabulary - Tính tích cực */}
					<Route path="/vocabulary/HAPpily-1" element={<HAPpily1 />} />
					<Route path="/vocabulary/HAPpily-2" element={<HAPpily2 />} />
					<Route path="/vocabulary/POSitively-1" element={<POSitively1 />} />
					<Route path="/vocabulary/POSitively-2" element={<POSitively2 />} />
					<Route path="/vocabulary/JOYfully-1" element={<JOYfully1 />} />
					<Route path="/vocabulary/JOYfully-2" element={<JOYfully2 />} />
					<Route path="/vocabulary/CHEERfully-1" element={<CHEERfully1 />} />
					<Route path="/vocabulary/CHEERfully-2" element={<CHEERfully2 />} />

					{/* 24. Vocabulary - Tính nhẹ nhàng */}
					<Route path="/vocabulary/GENTly-1" element={<GENTly1 />} />
					<Route path="/vocabulary/GENTly-2" element={<GENTly2 />} />
					<Route path="/vocabulary/DELicately-1" element={<DELicately1 />} />
					<Route path="/vocabulary/DELicately-2" element={<DELicately2 />} />
					<Route path="/vocabulary/SOFTly-1" element={<SOFTly1 />} />
					<Route path="/vocabulary/SOFTly-2" element={<SOFTly2 />} />
					<Route path="/vocabulary/TENderly-1" element={<TENderly1 />} />
					<Route path="/vocabulary/TENderly-2" element={<TENderly2 />} />


			</Route>

		</Routes>

	</Suspense>

	);
}