import { Topas_ico, Fresscom_ico, Epi_ico, Omada_ico, Ruijie_ico } from "../components/Bpn_imgs";

export default function BusinessPartners() {
  return (
    <div className="wrap">
      <header className="page-intro" data-enter>
        <p className="eyebrow">Business relationships</p>
        <h1>Business partners</h1>
      </header>
      <div className="logo-grid logo-grid--three-two" aria-label="Business partner logos">
        <Fresscom_ico />
        <Topas_ico />
        <Epi_ico />
        <Omada_ico />
        <Ruijie_ico />
      </div>
    </div>
  );
}
