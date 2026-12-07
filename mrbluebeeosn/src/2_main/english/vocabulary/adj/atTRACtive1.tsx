import React from 'react';
import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import EyeIcon from '@/components/view/EyeIcon';
import ViewCounter from '@/components/view/ViewCounter';
import LikeButton from '@/components/like/LikeButton';

export default function atTRACtive1(): React.JSX.Element {

  const postId = "atTRACtive1";

  return (<>

  <main className="image image2">

    <article>
    
      <h4><HashLink smooth to="/vocabulary#ADjectives-terms"><mark className="highlight-tertiary-padding-4-8">ADjectives</mark></HashLink></h4>
      
      <h1 className="margin-y-50 text-center">atTRACtive</h1>

      <div className="example">
                                            
        <p className="example-sentence text-center">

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

      <p className="margin-bottom-30"><strong>atTRACtive</strong> (ADjective): It's captivating, fascinating, and alluring. This term refers to a person or object that gets people's attention, makes them curious, or makes them want to be nice.</p>

        <ul className="list-square">
      
          <li id="ADjective">the NEW JOB OFfer <span className="pill-teal">CAME</span> with a VERy atTRACtive SALary.</li>
          <li className="margin-bottom-20 list-none">The new job offer <span className="pill-teal">included</span> a very good salary.</li>

          <li>he <span className="pill-teal">has</span> a VERy atTRACtive SMILE.</li>
          <li className="list-none">He <span className="pill-teal">has</span> a very handsome smile.</li>
      
        </ul>

      {/* =============================
            pronunciAtion
      ============================= */}

      <h3 className="margin-y-50 text-center">pronunciAtion</h3>

      <div className="text-border1 padding-top-20 padding-bottom-10 highlight-238-padding-4-8 bee-container">

        <div>

          <ul className="list-square padding-left-40">

            <li>IPA: [a̛t TRAC tive] /əˈtræk.tɪv/</li>
            <li>phoNETic BREAKdown: uh-TRAK-tiv</li>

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

      <p className="margin-bottom-20">Mastering words with the same root lets you flex your vocabulary and express the same idea using different types of words.</p>

        <ul className="list-square">

          <li id="NOUN">the Eiffel TOWer <span className="pill-teal">is</span> a MAjor TOUrist atTRACtion in PARis.</li>
          <li className="margin-bottom-20 list-none">The Eiffel Tower <span className="pill-teal">is</span> a popular tourist destination in Paris.</li>

          <li>the PHYSical atTRACtiveness of the PROduct deSIGN <span className="pill-teal">HELPED inCREASE</span> SALES.</li>
          <li className="margin-bottom-20 list-none">The design of the product <span className="pill-teal">made</span> it more attractive to customers, which <span className="pill-teal">helped</span> sales.</li>

          <li id="VERB">BRIGHT COLors OFten <span className="pill-teal">atTRACT</span> BUTterflies to the GARden.</li>
          <li className="margin-bottom-20 list-none">Bright colors <span className="pill-teal">attract</span> butterflies to your garden.</li>

          <li id="ADverb">the TAble <span className="pill-teal">was</span> atTRACtively <span className="pill-teal">DEcorated</span> with FLOWers and CANdles.</li>
          <li className="list-none">The table <span className="pill-teal">was</span> beautifully <span className="pill-teal">decorated</span> with flowers and candles.</li>

        </ul>

      {/* =============================
            SYNonyms
      ============================= */}

      <h3 className="margin-y-50 text-center">SYNonyms</h3>

      <p className="margin-bottom-40">Here are some words that have similar meanings but different usage nuances.</p>

      {/* =============================
            1. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>1. apPEALing</strong>: It's appealing because... To make someone interested or want something; often used when talking about ideas or choices.</p>

        <ul className="list-square">

          <li>the iDEa of a LONG vaCAtion <span className="pill-teal">is</span> VERy apPEALing to me RIGHT NOW.</li>
          <li className="list-none">I really <span className="pill-teal">want</span> to <span className="pill-teal">take</span> a long vacation.</li>

        </ul>

      {/* =============================
            2. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>2. alLURing</strong>: It has a strong, mysterious, or attractive charm.</p>

        <ul className="list-square">

          <li>the TROPical Island <span className="pill-teal">has</span> an alLURing ATmosphere that <span className="pill-teal">DRAWS</span> VISitors <strong>ever</strong>y YEAR.</li>
          <li className="list-none">The Tropical Island <span className="pill-teal">has</span> a beautiful setting that <span className="pill-teal">brings</span> visitors back every year.</li>

        </ul>

      {/* =============================
            3. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>3. CAPtivating</strong>: It's captivating. To fascinate someone and make them pay full attention.</p>

        <ul className="list-square">

          <li>her CAPtivating perFORmance <span className="pill-teal">HELD</span> the AUdience’s atTENtion un<strong>til</strong> the VERy END.</li>
          <li className="list-none">The audience <span className="pill-teal">was captivated</span> by her performance, which <span className="pill-teal">kept</span> their attention until the very end.</li>

        </ul>

      {/* =============================
            4. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>4. CHARMing</strong>: She is graceful, charming, and lovable.</p>

        <ul className="list-square">

          <li>we <span className="pill-teal">STAYED</span> in a CHARMing LITtle COTtage by the SEA.</li>
          <li className="list-none">We <span className="pill-teal">stayed</span> in a small, charming cottage near the sea.</li>

        </ul>

      {/* =============================
            5.  
      ============================= */}

      <p className="margin-top-20" id=""><strong>5. enGAging</strong>: It's captivating; it makes others want to participate or interact.</p>

        <ul className="list-square">

          <li>the SPEAker <span className="pill-teal">had</span> an enGAging persoNALity that <span className="pill-teal">MADE</span> the LECture enJOYable.</li>
          <li className="list-none">The speaker <span className="pill-teal">had</span> a great personality that <span className="pill-teal">made</span> everyone <span className="pill-teal">enjoy</span> the lecture!</li>

        </ul>

      {/* =============================
            6. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>6. FAScinating</strong>: It's fascinating - you can't take your eyes off it or stop thinking about it.</p>

        <ul className="list-square">

          <li>i <span className="pill-teal">FOUND</span> the docuMENtary a<strong>bout</strong> DEEP-SEA CREAtures ABsolutely FAScinating.</li>
          <li className="list-none">I <span className="pill-teal">thought</span> the documentary about deep-sea life <span className="pill-teal">was</span> really interesting.</li>

        </ul>

      <div className="viewcounter">
      
        <div className="post-date no-margin">
          <span>April 27, 2026 · by 💎GEM ·</span>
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