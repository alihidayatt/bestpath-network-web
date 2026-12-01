import { DanuCircleImg, AldiCircleImg, AgamCircleImg, HazrulCircleImg, HamdanCircleImg, MiftahCircleImg } from "../components/Bpn_imgs";

export default function Teams() {
  return (
    <div className="wrap">
      <header className="page-intro" data-enter>
        <p className="eyebrow">Our team</p>
        <h1>Network engineers and trainers</h1>
        <p className="lead">Meet the six people listed on our team, with their certifications and areas of work.</p>
      </header>
      <div className="team-grid">
        <article className="team-member" id="danu-wiyoto">
          <DanuCircleImg />
          <h2>Danu Wiyoto, S.Kom</h2>
          <p>CCNA, CCNP EI, CCDP, CCNP SP, CCIE EI #48413, H3CNE, H3CSE, ACSA, ACSP, MTCNA</p>
          <ul>
            <li>Network Consultant</li>
            <li>Trainer</li>
            <li>Network Engineer</li>
            <li>Network Planning & Design</li>
          </ul>
        </article>
        <article className="team-member" id="aldi-arya-putra-pebriana">
          <AldiCircleImg />
          <h2>Aldi Arya Putra Pebriana</h2>
          <p>CCNA, CCNP - EI, MTCNA, MTCRE, RCNA RS, RSE - Reyee</p>
          <ul>
            <li>Network Engineer</li>
            <li>Trainer</li>
            <li>Project Manager</li>
          </ul>
        </article>
        <article className="team-member" id="agam-riandy">
          <AgamCircleImg />
          <h2>Agam Riandy</h2>
          <p>CCNA, JNCIA-JUNOS, RCNA-RS, MTCNA</p>
          <ul>
            <li>Network Engineer</li>
            <li>Trainer</li>
            <li>Technical Leader</li>
          </ul>
        </article>
        <article className="team-member" id="mohammad-hazrul-azwar">
          <HazrulCircleImg />
          <h2>Mohammad Hazrul Azwar</h2>
          <p>MTCNA, CCNA, OCNA - R&amp;S, OCNA - Wireless, VCSA 3, Omada Master, RCNA - R&amp;S, RCNA - WLAN</p>
          <ul>
            <li>Network Engineer</li>
            <li>Trainer</li>
          </ul>
        </article>
        <article className="team-member" id="hamdan-hibatullah">
          <HamdanCircleImg />
          <h2>Hamdan Hibatullah</h2>
          <p>RCNA-WLAN, RCNA-R&amp;S</p>
          <ul>
            <li>Network Engineer</li>
            <li>Technical Leader</li>
          </ul>
        </article>
        <article className="team-member" id="miftah-rafid-syahrial">
          <MiftahCircleImg />
          <h2>Miftah Rafid Syahrial</h2>
          <p>MySkill Data Analyst, MTCNA, SNI-8799 Awareness</p>
          <ul>
            <li>Data Center Reviewer</li>
            <li>Data Center Trainer</li>
            <li>Project Manager or Assistant PM</li>
            <li>Lead Project Administration</li>
            <li>Website Programmer &amp; Administrator</li>
            <li>Domain Administrator</li>
            <li>Email Administrator</li>
          </ul>
        </article>
      </div>
    </div>
  );
}
