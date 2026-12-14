import dbConnect from '@/lib/mongodb';
import GeneralSettings from '@/models/GeneralSettings';
import Project from '@/models/Project';
import Experience from '@/models/Experience';
import Skill from '@/models/Skill';
import Expertise from '@/models/Expertise';
import Certification from '@/models/Certification';
import HomePortfolio from '@/components/HomePortfolio';

export const dynamic = 'force-dynamic';

export default async function Home() {
  await dbConnect();

  const [settings, projects, experiences, skills, expertise, certifications] =
    await Promise.all([
      GeneralSettings.findOne({}).lean(),
      Project.find({}).lean(),
      Experience.find({}).sort({ order: 1 }).lean(),
      Skill.find({}).sort({ order: 1 }).lean(),
      Expertise.find({}).sort({ order: 1 }).lean(),
      Certification.find({}).sort({ order: 1 }).lean(),
    ]);

  const initialPortfolioData = JSON.parse(
    JSON.stringify({
      settings,
      projects,
      experiences,
      skills,
      expertise,
      certifications,
    })
  );

  return <HomePortfolio initialPortfolioData={initialPortfolioData} />;
}
