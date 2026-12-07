import React from 'react';
import { Link } from "react-router-dom";
import { HashLink } from 'react-router-hash-link';
import EyeIcon from '@/components/view/EyeIcon';
import ViewCounter from '@/components/view/ViewCounter';
import LikeButton from '@/components/like/LikeButton';

export default function BEAUtiful1(): React.JSX.Element {

  const postId = "BEAUtiful1";

  return (<>

  <main className="image image2">

    <article>
    
      <h4><HashLink smooth to="/vocabulary#ADjectives-terms"><mark className="highlight-tertiary-padding-4-8">ADjectives</mark></HashLink></h4>
      
      <h1 className="margin-y-50 text-center">BEAUtiful</h1>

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

      <p className="margin-bottom-30"><strong>BEAUtiful</strong> (ADjective): something that is beautiful is pleasing to the senses (especially the eyes) or the mind. This term often implies harmony, excellence, or high aesthetic value.</p>

        <ul className="list-square">
      
          <li id="ADjective">the SUNset <strong>o</strong>ver the Ocean <span className="pill-teal">was</span> TRUly BEAUtiful.</li>
          <li className="margin-bottom-20 list-none">It <span className="pill-teal">was</span> beautiful to <span className="pill-teal">see</span> the sun <span className="pill-teal">setting over</span> the ocean.</li>

          <li>WHAT a BEAUtiful SUNset!</li>
          <li className="margin-bottom-20 list-none">Wow, what a gorgeous sunset!</li>

          <li>the POet <span className="pill-teal">WROTE</span> a<strong>bout</strong> the BEAUteous STARS in the NIGHT SKY.</li>
          <li className="list-none">The poet <span className="pill-teal">wrote</span> about how beautiful the stars <span className="pill-teal">looked</span> in the night sky.</li>
      
        </ul>

      {/* =============================
            pronunciAtion
      ============================= */}

      <h3 className="margin-y-50 text-center">pronunciAtion</h3>

      <div className="text-border1 padding-top-20 padding-bottom-10 highlight-238-padding-4-8 bee-container">

        <div>

          <ul className="list-square padding-left-40">

            <li>IPA: [BĒAU ti fưl] /ˈbjuː.tɪ.fəl/</li>
            <li>phoNETic BREAKdown: BYOO-tih-ful</li>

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

      <p className="margin-bottom-20">Knowing how to switch between different parts of speech helps you express yourself more flexibly, especially when using structures that focus on nouns to describe characteristics.</p>

        <ul className="list-square">
          
          <li id="NOUN">the BEAUty of the LANDscape <span className="pill-teal">TOOK</span> my BREATH aWAY.</li>
          <li className="margin-bottom-20 list-none">The beauty of the landscape <span className="pill-teal">was</span> so amazing that I <span className="pill-teal">was</span> very impressed.</li>

          <li>the proFESsional beauTIcian <span className="pill-teal">prePARED</span> the ACtors for the FILM.</li>
          <li className="margin-bottom-20 list-none">The professional makeup artist <span className="pill-teal">prepared</span> the actors for the movie.</li>

          <li id="VERB">they <span className="pill-teal">deCIded</span> to <span className="pill-teal">BEAUtify</span> the GARden with SEAsonal FLOWers.</li>
          <li className="margin-bottom-20 list-none">They <span className="pill-teal">decided</span> to <span className="pill-teal">add</span> some flowers to their garden to <span className="pill-teal">make</span> it <span className="pill-teal">look</span> more beautiful.</li>

          <li id="ADverb">the MUsic <span className="pill-teal">was</span> BEAUtifully <span className="pill-teal">comPOSED</span> and <span className="pill-teal">MOVED</span> the enTIre AUdience.</li>
          <li className="list-none">The music <span className="pill-teal">was</span> beautifully <span className="pill-teal">composed</span> and it <span className="pill-teal">moved</span> everyone in the audience.</li>

        </ul>

      {/* =============================
            SYNonyms
      ============================= */}

      <h3 className="margin-y-50 text-center">SYNonyms</h3>

      <p className="margin-bottom-40">The synonyms below offer more exact shades of meaning depending on the exact situation.</p>

      {/* =============================
            1. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>1. GORgeous</strong>: It's beautiful! This look is bright and eye-catching, and it often leaves a strong first impression.</p>

        <ul className="list-square">

          <li>the BRIDE <span className="pill-teal">LOOKED</span> ABsolutely GORgeous in her LACE GOWN.</li>
          <li className="list-none">The wedding dress the bride <span className="pill-teal">wore</span> <span className="pill-teal">made</span> her <span className="pill-teal">look</span> absolutely gorgeous.</li>

        </ul>

      {/* =============================
            2. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>2. STUNning</strong>: Wow! This is a reference to beauty that is so overwhelming that it leaves the viewer speechless or surprised.</p>

        <ul className="list-square">

          <li>the PENThouse <span className="pill-teal">OFfers</span> a STUNning VIEW of the CIty SKYline.</li>
          <li className="list-none">The penthouse <span className="pill-teal">has</span> a great view of the city skyline.</li>

        </ul>

      {/* =============================
            3. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>3. exQUISite</strong>: This looks elegant and sophisticated, and it shows exceptional craftsmanship.</p>

        <ul className="list-square">

          <li>the muSEum <span className="pill-teal">disPLAYED</span> a colLECtion of exQUISite HAND-PAINted ceRAMics.</li>
          <li className="list-none">The museum <span className="pill-teal">put on</span> a show of beautiful hand-painted ceramics.</li>

        </ul>

      {/* =============================
            4. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>4. LOVEly</strong>: It's lovely. It's beautiful, charming, and makes you feel warm and cozy.</p>

        <ul className="list-square">

          <li>we <span className="pill-teal">had</span> a LOVEly afterNOON <span className="pill-teal">WALKing</span> through the boTANical GARdens.</li>
          <li className="list-none">We <span className="pill-teal">had</span> a wonderful afternoon <span className="pill-teal">walking</span> through the botanical gardens.</li>

        </ul>

      {/* =============================
            5. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>5. RAdiant</strong>: This means that it is often seen as a sign of beauty, and it is often associated with feelings of health and happiness.</p>

        <ul className="list-square">

          <li>she <span className="pill-teal">GAVE</span> a RAdiant SMILE that INstantly <span className="pill-teal">BRIGHtened</span> the ROOM.</li>
          <li className="list-none">She <span className="pill-teal">smiled</span> so brightly that it immediately <span className="pill-teal">made</span> the room <span className="pill-teal">feel</span> lighter and more welcoming.</li>

        </ul>

      {/* =============================
            6. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>6. aesTHETic</strong>: The word "aesthetic" means "relating to beauty or art."</p>

        <ul className="list-square">

          <li>the NEW FURniture <span className="pill-teal">was CHOsen</span> for PUREly aesTHETic REAsons.</li>
          <li className="list-none">The new furniture's main reason for <span className="pill-teal">being chosen</span> <span className="pill-teal">was</span> its beautiful appearance.</li>

        </ul>

      {/* =============================
            7. 
      ============================= */}

      <p className="margin-top-20" id=""><strong>7. magNIFicent</strong>: Amazing! This word describes beauty that is impressive and grand.</p>

        <ul className="list-square">

          <li>the magNIFicent ARchitecture of the caTHEdral <span className="pill-teal">DATES BACK</span> to the TWELFTH CENtury.</li>
          <li className="list-none">The cathedral <span className="pill-teal">was built</span> in the 1200s and <span className="pill-teal">has</span> a very beautiful design.</li>

        </ul>

      <div className="viewcounter">
      
        <div className="post-date no-margin">
          <span>April 26, 2026 · by 💎GEM ·</span>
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