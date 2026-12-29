import PageHero from '../components/PageHero';
import DisciplinesIndex from '../components/DisciplinesIndex';
import disciplinesHeroImg from '../assets/residential/dr.Sandeep tiwari/shortlisted pics/double height drawing room 1.webp';

function DisciplinesPage() {
  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <PageHero
        image={disciplinesHeroImg}
        imageAlt="Double height drawing room interior designed by Abhikarm"
        projectCredit="Dr. Sandeep Tiwari Residence · Lucknow"
        breadcrumb="Disciplines"
        eyebrow="What We Do"
        title="Four disciplines."
        accentTitle="One considered approach."
        description="From the first site reading to the final planted courtyard, our teams bring architecture, interiors, urban planning, and landscape together."
      />
      <DisciplinesIndex
        showHeader={false}
        cardMinHeightClass="min-h-[280px] md:min-h-[360px]"
        sectionPaddingClass="py-14 md:py-20"
      />
    </main>
  );
}

export default DisciplinesPage;
