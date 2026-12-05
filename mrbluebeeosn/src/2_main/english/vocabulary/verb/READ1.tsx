import React from 'react';
import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import EyeIcon from '@/components/view/EyeIcon';
import ViewCounter from '@/components/view/ViewCounter';
import LikeButton from '@/components/like/LikeButton';

export default function READ1(): React.JSX.Element {

  const postId = "READ1";

  return (<>

  <main className="image image2">

    <article>
    
      <h4><HashLink smooth to="/vocabulary#verbs-terms"><mark className="highlight-tertiary-padding-4-8">VERBS</mark></HashLink></h4>
      
      <h1 className="margin-y-50 text-center">READ</h1>

      {/* This is the content of English Learning Term. */}

      <h4 className="margin-bottom-30 text-center">The Morphological Framework of CGEL 2002: Understanding "Forms" and Syncretism in the Paradigm of Read</h4>

      
      {/* I.  */}

      <h3 className="margin-y-50 text-center">I. The Inflectional Paradigm of the Lexical Verb Read</h3>
      
      <p>Under the CGEL 2002 framework, standard lexical verbs are analyzed through their distinct inflectional <strong>forms</strong> rather than being split into separate traditional tenses.</p>
      
      <p>The lexical verb read serves as a classic textbook example of heavy syncretism. While a prototypical irregular verb like take utilizes five distinct written shapes (take, takes, took, taking, taken), read collapses its paradigm into only three distinct written shapes and four distinct spoken shapes to cover all six core inflectional roles:</p>

      <table className="margin-y-50">
          <thead>
            <tr>
              <th>Base Form (V1)</th>
              <th>Past Simple (V2)</th>
							<th>Past Participle (V3)</th>
							<th>Present Participle (V4)</th>
							<th>3rd Person Singular (V5)</th>
            </tr>
          </thead>

          <tbody>

						<tr>
              <td>READ</td>
              <td>READ</td>
							<td>READ</td>
              <td>READing</td>
							<td>READS</td>
            </tr>

          </tbody>
        </table>

      <h4 className="margin-y-40">V1. Plain present form: read /riːd/</h4>
          
      <p className="text-indent-whole">– Used for the present tense with all other subject persons and numbers.</p>
      
        <ul className="list-square">
      
          <li>They <span className="pill-teal">read</span> academic journals to <span className="pill-teal">stay</span> updated with their research.</li>
      
          <li>I always <span className="pill-teal">read</span> a few pages of a book before <span className="pill-teal">falling</span> asleep.</li>
      
        </ul>

      
      <h4 className="margin-y-40">V1. Plain form: read /riːd/</h4>
          
      <p className="text-indent-whole">– Used as the base for inflected constructions, including imperative, subjunctive, and infinitival clauses.</p>
      
        <ul className="list-square">
      
          <li>You <span className="pill-teal">must read</span> the instructions carefully.</li>
      
          <li>It <span className="pill-teal">is</span> vital that he <span className="pill-teal">read</span> this report before the meeting <span className="pill-teal">starts.</span></li>
          <li className="list-none">Since we say "that he <strong>be</strong> here" (<strong>Plain form</strong>) and not "that he <strong>is</strong>/<strong>reads</strong> here", the verb read in your example is 100% a <strong>Plain form</strong>.</li>
      
        </ul>
      
      
      <h4 className="margin-y-40">V2. Preterite form: READ /rɛd/</h4>
          
      <p className="text-indent-whole">– Used exclusively for the independent past tense literal or modal contexts.</p>
      
        <ul className="list-square">
      
          <li>She <span className="pill-teal">read</span> the entire novel last night before <span className="pill-teal">going </span>to bed.</li>
      
          <li>We <span className="pill-teal">read</span> the contract thoroughly before <span className="pill-teal">signing</span> it yesterday.</li>
      
        </ul>

      
      <h4 className="margin-y-40">V3. Past participle form: read /rɛd/ </h4>
          
      <p className="text-indent-whole">– Used in perfective aspects and passive voice constructions.</p>
      
        <ul className="list-square">
      
          <li>I <span className="pill-teal">have</span> already <span className="pill-teal">read</span> that email three times today.</li>
      
          <li>The poem <span className="pill-teal">was</span> beautifully <span className="pill-teal">read</span> by the author at the event.</li>
      
        </ul>
      
      
      <h4 className="margin-y-40">V4. Gerund-participle form: reading /riːdɪŋ/</h4>
          
      <p className="text-indent-whole">– A unified form representing the single inflectional shape historically divided into gerunds and present participles.</p>
      
        <ul className="list-square">
      
          <li><span className="pill-teal">Reading</span> books <span className="pill-teal">expands</span> your mind and <span className="pill-teal">builds</span> vocabulary.</li>
      
          <li>She <span className="pill-teal">is reading</span> a fascinating article right now.</li>
      
        </ul>

      
      <h4 className="margin-y-40">V5. 3rd singular present form: reads /riːdz/</h4>
          
      <p className="text-indent-whole">– Used for the present tense with a third-person singular subject.</p>
      
        <ul className="list-square">
      
          <li>He <span className="pill-teal">reads</span> the morning newspaper every single day.</li>
      
          <li>The professor <span className="pill-teal">reads</span> every essay with meticulous attention.</li>
      
        </ul>

      
      {/* I.  */}

      <h3 className="margin-y-50 text-center">II. Theoretical Foundation: Why CGEL 2002 Mandates "Form" over "Verb"</h3>

      <p>In the structural framework established by Rodney Huddleston and Geoffrey K. Pullum in The Cambridge Grammar of the English Language (CGEL, 2002), lexical items and their grammatical variations are separated with absolute precision. The system strictly avoids terms like "Preterite verb" or "Present verb," mandating the word <strong>Form</strong> instead due to two foundational linguistic principles:</p>
      
        <ul className="list-square">
      
          <li>A "<strong>Verb</strong>" is a LEXeme (An Abstract Lexical Unit.s):</li>
          <li className="margin-bottom-20 list-none">The verb READ is a single, abstract dictionary entry. Whether it manifests in speech or writing as read, reads, or reading, it remains the exact same underlying verb. Calling a specific slot in a paradigm a "Preterite verb" is a taxonomic error; it incorrectly implies that English possesses a unique part-of-speech category or a different vocabulary word for the past tense.</li>
      
          <li>A "<strong>Form</strong>" is an Inflectional Realization:</li>
          <li className="list-none">A single LEXeme must put on different morphological "clothes"—known as inflectional forms—to fulfill specific syntactic roles in a sentence. Therefore, Preterite <strong>form</strong> accurately means "the past tense inflectional variant of the LEXeme READ."</li>
      
        </ul>
      
      <p className="margin-top-20">Using the word <strong>Form</strong> is crucial to illustrating Syncretism (where a single shape represents multiple distinct grammatical slots). It proves that while the single verb read only has three written shapes (read, reads, reading), it dynamically occupies six distinct inflectional <strong>forms</strong> depending on its syntactic environment.</p>
      

      <div className="viewcounter">
      
        <div className="post-date no-margin">
          <span>sepTEMber 27, 2026 · by 💎GOOgle SEARCH AI ·</span>
        </div>

        <div className="eye-icon no-margin">
          <EyeIcon />
        </div>

        <div className="post-date no-margin">
          <ViewCounter postId={postId} />
        </div>

        <div className="like-button no-margin">
          <LikeButton postId={postId} />
        </div>

      </div>

    </article>

  </main>

  </>);
}