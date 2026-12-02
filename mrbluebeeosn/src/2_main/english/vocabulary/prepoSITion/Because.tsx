import React from 'react';
import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import EyeIcon from '@/components/view/EyeIcon';
import ViewCounter from '@/components/view/ViewCounter';
import LikeButton from '@/components/like/LikeButton';

export default function Because(): React.JSX.Element {

  const postId = "Because";

  return (<>

  <main className="image image2">

    <article>
    
      <h4><HashLink smooth to="/vocabulary#prepoSITion-PHRASE"><mark className="highlight-tertiary-padding-4-8">prepoSITion PHRASE</mark></HashLink></h4>
      
      <h1 className="margin-y-50 text-center">be<strong>cause</strong></h1>

      <div className="example">
                                            
        <p className="example-sentence text-center">
          <span className="highlight-255-padding-0-4 text-border" >
            <HashLink smooth to="#prepoSITion">prepoSITion</HashLink>
          </span> &nbsp;
          
          <span className="highlight-255-padding-0-4 text-border">
            <HashLink smooth to="#ADjective">ADjective</HashLink>
          </span> &nbsp;
          
          <span className="highlight-255-padding-0-4 text-border">
            <HashLink smooth to="#NOUN">NOUN</HashLink>
          </span> &nbsp;

          <span className="highlight-255-padding-0-4 text-border">
            <HashLink smooth to="#VERB">VERB</HashLink>
          </span> &nbsp;

          <span className="highlight-255-padding-0-4 text-border">
            <HashLink smooth to="#ADverb">ADverb</HashLink>
          </span> &nbsp;

        </p>

      </div>

      {/* This is the content of Vocabulary Term. */}

      <p className="margin-bottom-30">be<strong>cause</strong> (prepoSITion): This word is used to introduce a clause that states the cause or reason for a previous event or action.</p>
      
        <ul className="list-square">
      
          <li id="prepoSITion">we <span className="pill-teal">STAYED</span> inDOORS be<strong>cause</strong> it <span className="pill-teal">was RAINing</span> HEAVily.</li>
          <li className="margin-bottom-20 list-none">We <span className="pill-teal">did</span> not <span className="pill-teal">go</span> outside because it <span className="pill-teal">was raining</span> a lot.</li>

          <li>i <span className="pill-teal">PASSED</span> the eXAM be<strong>cause</strong> i <span className="pill-teal">STUDied</span> HARD <strong>ever</strong>y NIGHT.</li>
          <li className="list-none">I <span className="pill-teal">passed</span> the exam because I <span className="pill-teal">studied</span> hard every night.</li>
      
        </ul>

      {/* =============================
            pronunciAtion
      ============================= */}

      <h3 className="margin-y-50 text-center">pronunciAtion</h3>

      <div className="text-border1 padding-top-20 padding-bottom-10 highlight-238-padding-4-8 bee-container">

        <div>

          <ul className="list-square padding-left-40">

            <li>IPA: [beCAUSE][be CAUSE] /bɪˈkɒz/ (UK) hoặc /bɪˈkɔːz/ (US)</li>
            <li>phoNETic BREAKdown: bih-KAWZ</li>

          </ul>

        </div>

        <div className="bee-wrapper">
          <img src="/assets/images/bee2.png" alt="Mr. Bee Osn"/>
        </div>

      </div>

      {/* =============================
            WORD FAMILy
      ============================= */}

      <h3 className="margin-y-50 text-center">WORD FAMILy</h3>

      <p className="margin-bottom-20">The word "because" originally came from the phrase "by CAUSE of." So, words in this language are based on the root word "CAUSE".</p>

        <ul className="list-square">
        
          <li id="prepoSITion">the FLIGHT <span className="pill-teal">was deLAYED</span> be<strong>cause</strong> of the THICK FOG.</li>
          <li className="margin-bottom-20 list-none">The plane <span className="pill-teal">could</span> not <span className="pill-teal">take off</span> because there <span className="pill-teal">was</span> too much fog.</li>
        
          <li id="ADjective">there <span className="pill-teal">is</span> a CLEAR CAUsal LINK between POVerty and LACK of eduCAtion.</li>
          <li className="margin-bottom-20 list-none">There <span className="pill-teal">is</span> a clear link between <span className="pill-teal">being</span> poor and not <span className="pill-teal">having</span> a good education.</li>

          <li id="NOUN">the poLICE <span className="pill-teal">are TRYing</span> to <span className="pill-teal">FIND</span> the CAUSE of the ACcident.</li>
          <li className="margin-bottom-20 list-none">The police <span className="pill-teal">are trying</span> to <span className="pill-teal">figure out</span> what <span className="pill-teal">caused</span> the accident.</li>
          
          <li>the STUDy <span className="pill-teal">inVEStigates</span> the LAW of cauSALity in HUman beHAvior.</li>
          <li className="margin-bottom-20 list-none">The study <span className="pill-teal">looks at</span> how people's thoughts and actions <span className="pill-teal">are</span> related to each other.</li>

          <li>the reSEARCH <span className="pill-teal">PROVED</span> a STRONG cauSAtion between <span className="pill-teal">SMOking</span> and LUNG diSEASE.</li>
          <li className="margin-bottom-20 list-none">Research <span className="pill-teal">showed</span> a clear link between <span className="pill-teal">smoking</span> and lung disease.</li>

          <li id="VERB">the HEAVy RAIN <span className="pill-teal">could CAUSE</span> seVERE FLOODing in LOW-LYing AReas.</li>
          <li className="margin-bottom-20 list-none">Heavy rain <span className="pill-teal">could cause</span> major flooding in low-lying areas.</li>

          <li id="ADverb">the TWO hisTORical eVENTS <span className="pill-teal">are</span> CAUsally reLAted to EACH OTHer.</li>
          <li className="margin-bottom-20 list-none">There <span className="pill-teal">is</span> usually a connection between the two historical events.</li>
          

        </ul>

      {/* =============================
            SYNonyms
      ============================= */}

      <h3 className="margin-y-50 text-center">SYNonyms</h3>

      <p className="margin-bottom-20">Here are some different ways to say "because" that have different meanings or structures.</p>

      {/* =============================
            1. 
      ============================= */}

      <p className="margin-top-20" id="">1. since: Use this when the reason is already known to everyone involved, or when the reason is less important than the outcome.</p>

        <ul className="list-square">

          <li>since you <span className="pill-teal">are</span> alREADy HERE, you <span className="pill-teal">can HELP</span> us with DINner.</li>
          <li className="list-none">Since you<span className="pill-teal">'re</span> already here, you <span className="pill-teal">can cook</span> dinner.</li>

        </ul>

      {/* =============================
            2. 
      ============================= */}

      <p className="margin-top-20" id="">2. as: It is usually written in a slightly more formal style, and it generally places the main clause—the clause that explains the reason or reason for something - at the beginning of the sentence..</p>

        <ul className="list-square">

          <li>as the WEAther <span className="pill-teal">was</span> BAD, the OUTdoor FLIGHT <span className="pill-teal">was CANceled.</span></li>
          <li className="list-none">Since the weather <span className="pill-teal">was</span> bad, the flight outside <span className="pill-teal">was canceled.</span></li>

        </ul>

      {/* =============================
            3. 
      ============================= */}

      <p className="margin-top-20" id="">3. GIVen that: The phrase "given that" is often used when talking about something that led to a certain conclusion.</p>

        <ul className="list-square">

          <li><span className="pill-teal">GIVen</span> that she <span className="pill-teal">has</span> no PRIor exPErience, she <span className="pill-teal">DID</span> a WONderful JOB.</li>
          <li className="list-none">She <span className="pill-teal">did</span> a great job, especially since she <span className="pill-teal">didn't have</span> any previous experience.</li>

        </ul>

      {/* =============================
            4. 
      ============================= */}

      <p className="margin-top-20" id="">4. NOW that: "Now" is used to talk about something new that has happened and is causing a result in the present or future.</p>

        <ul className="list-square">

          <li>NOW that the eXAMS <span className="pill-teal">are</span> OVer, we <span className="pill-teal">can</span> FInally <span className="pill-teal">reLAX.</span></li>
          <li className="list-none">Now that the exams <span className="pill-teal">are done,</span> we <span className="pill-teal">can</span> finally <span className="pill-teal">relax.</span></li>

        </ul>

      {/* =============================
            5. 
      ============================= */}

      <p className="margin-top-20" id="">5. SEEing that: People often use "see" in spoken language when the reason is obvious or has just been realized.</p>

        <ul className="list-square">

          <li><span className="pill-teal">SEEing</span> that it <span className="pill-teal">is GETting</span> LATE, we <span className="pill-teal">should</span> PROBably <span className="pill-teal">HEAD</span> HOME.</li>
          <li className="list-none">It<span className="pill-teal">'s getting</span> late, so we <span className="pill-teal">should</span> probably <span className="pill-teal">head</span> home.</li>

        </ul>

      {/* =============================
            6. 
      ============================= */}

      <p className="margin-top-20" id="">6. for: A preposition is a word that connects nouns or pronouns in a sentence. It can also add a formal, literary, or archaic tone to a sentence, explaining what the previous statement means.</p>

        <ul className="list-square">

          <li>we <span className="pill-teal">must START</span> EARly, for the JOURney <span className="pill-teal">is</span> LONG.</li>
          <li className="list-none">We <span className="pill-teal">have</span> to <span className="pill-teal">begin</span> early because the journey <span className="pill-teal">takes</span> a long time.</li>

        </ul>

      {/* =============================
            7. 
      ============================= */}

      <p className="margin-top-20" id="">7. in that: "Because" is used to explain or clarify a previous statement by giving a specific reason.</p>

        <ul className="list-square">

          <li>this comPUter <span className="pill-teal">is</span> uNIQUE in that it <span className="pill-teal">can THINK</span> like a HUman.</li>
          <li className="list-none">This computer <span className="pill-teal">is</span> different from all the others because it <span className="pill-teal">can think</span> like a person.</li>

        </ul>

      {/* =============================
            8. 
      ============================= */}

      <p className="margin-top-20" id="">8. On the GROUNDS that: The reason is as follows: "Based on the fact that" is often used in formal or legal contexts when presenting arguments or evidence.</p>

        <ul className="list-square">

          <li>he <span className="pill-teal">was acQUITted</span> on the GROUNDS that there <span className="pill-teal">was</span> insufFICient EVidence.</li>
          <li className="list-none">He <span className="pill-teal">was found</span> not guilty because there <span className="pill-teal">wasn't</span> enough evidence.</li>

        </ul>

      <div className="viewcounter">
      
        <div className="post-date no-margin">
          <span>MAY 18, 2026 · by 💎GEM ·</span>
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