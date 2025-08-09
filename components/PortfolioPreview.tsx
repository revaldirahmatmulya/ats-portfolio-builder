import React, { forwardRef } from 'react';
import type { PortfolioData } from '../types';
import { MailIcon, PhoneIcon, LinkedinIcon, GithubIcon, LinkIcon } from './icons';

interface PortfolioPreviewProps {
  portfolioData: PortfolioData;
}

const PreviewSection: React.FC<{ title: string; children: React.ReactNode; show: boolean }> = ({ title, children, show }) => {
  if (!show) return null;
  return (
    <div className="mt-6">
      <h2 className="text-lg font-bold text-slate-800 border-b-2 border-slate-300 pb-1 mb-3">{title.toUpperCase()}</h2>
      {children}
    </div>
  );
};

export const PortfolioPreview = forwardRef<HTMLDivElement, PortfolioPreviewProps>(({ portfolioData }, ref) => {
  const { personalInfo, experience, education, projects, skills } = portfolioData;

  const hasContactInfo = personalInfo.email || personalInfo.phone || personalInfo.linkedin || personalInfo.github || personalInfo.website;

  return (
    <div ref={ref} className="bg-white p-8 rounded-lg shadow-lg border border-slate-200/80 prose prose-slate max-w-none prose-sm">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-slate-900 mb-1">{personalInfo.name}</h1>
        <p className="text-md text-slate-600 font-medium">{personalInfo.title}</p>
      </div>

      {hasContactInfo && (
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-xs text-slate-600 mb-6">
          {personalInfo.email && <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-1.5 hover:text-slate-900"><MailIcon className="w-3.5 h-3.5"/>{personalInfo.email}</a>}
          {personalInfo.phone && <span className="flex items-center gap-1.5"><PhoneIcon className="w-3.5 h-3.5"/>{personalInfo.phone}</span>}
          {personalInfo.linkedin && <a href={personalInfo.linkedin} className="flex items-center gap-1.5 hover:text-slate-900"><LinkedinIcon className="w-3.5 h-3.5"/>LinkedIn</a>}
          {personalInfo.github && <a href={personalInfo.github} className="flex items-center gap-1.5 hover:text-slate-900"><GithubIcon className="w-3.5 h-3.5"/>GitHub</a>}
          {personalInfo.website && <a href={personalInfo.website} className="flex items-center gap-1.5 hover:text-slate-900"><LinkIcon className="w-3.5 h-3.5"/>Website</a>}
        </div>
      )}

      <PreviewSection title="Summary" show={!!personalInfo.summary}>
        <p className="text-slate-700">{personalInfo.summary}</p>
      </PreviewSection>

      <PreviewSection title="Skills" show={skills.length > 0}>
        <p className="text-slate-700">{skills.join(' | ')}</p>
      </PreviewSection>

      <PreviewSection title="Experience" show={experience.length > 0}>
        <div className="space-y-4">
          {experience.map(exp => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-slate-800">{exp.role}</h3>
                <p className="text-xs font-medium text-slate-500">{exp.startDate} - {exp.endDate}</p>
              </div>
              <p className="text-sm font-semibold text-slate-600 mb-1">{exp.company}</p>
              <div className="whitespace-pre-wrap text-slate-700">{exp.description}</div>
            </div>
          ))}
        </div>
      </PreviewSection>

      <PreviewSection title="Projects" show={projects.length > 0}>
        <div className="space-y-4">
          {projects.map(proj => (
            <div key={proj.id}>
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-slate-800">{proj.name}</h3>
                {proj.link && <a href={proj.link} className="text-xs font-medium text-slate-500 hover:text-slate-800">Link</a>}
              </div>
              <p className="text-sm font-semibold text-slate-600 mb-1">{proj.technologies}</p>
              <p className="text-slate-700">{proj.description}</p>
            </div>
          ))}
        </div>
      </PreviewSection>
      
      <PreviewSection title="Education" show={education.length > 0}>
        <div className="space-y-3">
          {education.map(edu => (
            <div key={edu.id}>
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-slate-800">{edu.institution}</h3>
                <p className="text-xs font-medium text-slate-500">{edu.startDate} - {edu.endDate}</p>
              </div>
              <p className="text-sm text-slate-600">{edu.degree}</p>
            </div>
          ))}
        </div>
      </PreviewSection>
    </div>
  );
});