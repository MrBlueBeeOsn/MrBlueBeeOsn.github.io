import React from 'react';
import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import EyeIcon from '@/components/view/EyeIcon';
import ViewCounter from '@/components/view/ViewCounter';
import LikeButton from '@/components/like/LikeButton';

export default function GRATEful1(): React.JSX.Element {

  const postId = "GRATEful1";

  return (<>

  <main className="image image2">

    <article>
    
      <h4><HashLink smooth to="/vocabulary#ADjectives-terms"><mark className="highlight-tertiary-padding-4-8">ADjectives</mark></HashLink></h4>
      
      <h1 className="margin-y-50 text-center">GRATEful</h1>

      <div className="example">
                                            
        <p className="example-sentence text-center">

          <span className="highlight-255-padding-0-4 text-border">
            <HashLink smooth to="#ADjective">ADjective</HashLink>
          </span> &nbsp;

          <span className="highlight-255-padding-0-4 text-border">
            <HashLink smooth to="#NOUN">NOUN</HashLink>
          </span> &nbsp;
          
          <span className="highlight-255-padding-0-4 text-border">
            <HashLink smooth to="#ADverb">ADverb</HashLink>
          </span> &nbsp;

        </p>

      </div>

      {/* This is the content of Vocabulary Term. */}

      <p className="margin-bottom-30"><strong>GRATEful</strong> (ADjective): Gratitude and appreciation. This word shows that you are thankful for what other people have done for you or for the good things you have received.</p>

        <ul className="list-square">
      
          <li id="ADjective">i <span className="pill-teal">am</span> DEEPly GRATEful for your supPORT during this DIFFicult TIME.</li>
          <li className="margin-bottom-20 list-none">I <span className="pill-teal">appreciate</span> your help during this hard time.</li>

          <li>she <span className="pill-teal">FELT</span> GRATEful for the WARM hospiTALity of her HOSTS.</li>
          <li className="list-none">She <span className="pill-teal">was</span> thankful for the kindness of her hosts.</li>
      
        </ul>

      {/* =============================
            pronunciAtion
      ============================= */}

      <h3 className="margin-y-50 text-center">pronunciAtion</h3>

      <div className="text-border1 padding-top-20 padding-bottom-10 highlight-238-padding-4-8 bee-container">

        <div>

          <ul className="list-square padding-left-40">

            <li>IPA: [GRĀTE ful] /ˈɡreɪt.fəl/</li>
            <li>phoNETic BREAKdown: GRAYT-ful</li>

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

      <p className="margin-bottom-20">Learning words with the same root helps you express yourself more flexibly by using different grammatical structures.</p>

        <ul className="list-square">

          <li id="NOUN">the SIMplest WAY to <span className="pill-teal">exPRESS</span> your GRATitude <span className="pill-teal">is</span> by <span className="pill-teal">SAYing</span> <span className="pill-teal">THANK</span> YOU.</li>
          <li className="margin-bottom-20 list-none">The simplest way to <span className="pill-teal">express</span> your gratitude is to <span className="pill-teal">say</span> <span className="pill-teal">"thank</span> you."</li>

          <li>a DEEP SENSE of GRATEfulness <span className="pill-teal">FILLED</span> her HEART when she <span className="pill-teal">SAW</span> her FAMILy SAFE.</li>
          <li className="margin-bottom-20 list-none">She <span className="pill-teal">felt</span> really thankful when she <span className="pill-teal">saw</span> that her family <span className="pill-teal">was</span> safe.</li>

          <li id="ADverb">he GRATEfully <span className="pill-teal">acCEPTed</span> the OFFer of a HOT MEAL.</li>
          <li className="margin-bottom-20 list-none">He <span className="pill-teal">was</span> thankful for the offer of a hot meal.</li>

        </ul>

      {/* =============================
            SYNonyms
      ============================= */}

      <h3 className="margin-y-50 text-center">SYNonyms</h3>

      <p className="margin-bottom-40">The words in the following list have more precise meanings depending on the specific situation.</p>

      {/* =============================
            1. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>1. THANKful</strong>: When we're grateful, we often feel happy or relieved because we're thankful that something bad didn't happen, or we're glad that something good did.</p>

        <ul className="list-square">

          <li>we <span className="pill-teal">were</span> THANKful that the STORM <span className="pill-teal">PASSED</span> without <span className="pill-teal">CAUSing</span> any DAMage.</li>
          <li className="list-none">We <span className="pill-teal">were</span> glad the storm <span className="pill-teal">passed</span> and there <span className="pill-teal">was</span> no damage.</li>

        </ul>

      {/* =============================
            2. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>2. apPREciative</strong>: To understand the value of something or to be thankful for it.</p>

        <ul className="list-square">

          <li>the COMpany <span className="pill-teal">is</span> HIGHly apPREciative of your HARD WORK and dediCAtion.</li>
          <li className="list-none">The company really <span className="pill-teal">appreciates</span> how hard you <span className="pill-teal">work</span> and how dedicated you <span className="pill-teal">are.</span></li>

        </ul>

      {/* =============================
            3. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>3. obLIGED</strong>: I am obliged. To feel thankful or to feel like you have to thank someone for a favor is the meaning of "grateful." "Grateful" is usually used in formal situations.</p>

        <ul className="list-square">

          <li>i <span className="pill-teal">would be</span> MUCH obLIGED if you <span className="pill-teal">could SEND</span> me the PROject DEtails.</li>
          <li className="list-none">I <span className="pill-teal">would</span> really <span className="pill-teal">appreciate</span> it if you <span className="pill-teal">could send</span> me the details about the project.</li>

        </ul>

      {/* =============================
            4. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>4. inDEBTed</strong>: To be in debt means to be very thankful to someone for helping you when you really needed it.</p>

        <ul className="list-square">

          <li>i <span className="pill-teal">am</span> forEVer inDEBTed to the DOCtors who <span className="pill-teal">SAVED</span> my LIFE.</li>
          <li className="list-none">I <span className="pill-teal">owe</span> a great deal of gratitude to the doctors who <span className="pill-teal">saved</span> my life.</li>

        </ul>

      {/* =============================
            5. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>5. beHOLDen</strong>: To feel like you have to do something for someone just because they have helped you.</p>

        <ul className="list-square">

          <li>she <span className="pill-teal">did NOT WANT</span> to <span className="pill-teal">be beHOLDen</span> to ANyone for her fiNANcial sucCESS.</li>
          <li className="list-none">She <span className="pill-teal">didn't want</span> to <span className="pill-teal">depend on</span> others for financial success.</li>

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