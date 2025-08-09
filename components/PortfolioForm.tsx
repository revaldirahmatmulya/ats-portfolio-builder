import React, { useCallback } from 'react';
import type { PortfolioData, Experience, Education, Project } from '../types';
import { PlusIcon, TrashIcon } from './icons';

// A mapped type to link section keys to their item types
type MappedPortfolioItem = {
  experience: Experience;
  education: Education;
  projects: Project;
};
// A type for portfolio sections that are arrays of items with an 'id'.
type ArraySectionKey = keyof MappedPortfolioItem;

interface PortfolioFormProps {
  portfolioData: PortfolioData;
  setPortfolioData: React.Dispatch<React.SetStateAction<PortfolioData>>;
}

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200/80">
    <h2 className="text-xl font-bold mb-4 text-slate-700">{title}</h2>
    {children}
  </div>
);

const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input {...props} className="bg-white w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-400 transition" />
);

const Textarea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea {...props} className=" bg-white w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-400 transition" rows={5} />
);

export const PortfolioForm: React.FC<PortfolioFormProps> = ({ portfolioData, setPortfolioData }) => {

  const handlePersonalInfoChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPortfolioData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [name]: value } }));
  }, [setPortfolioData]);

  const handleItemChange = useCallback(<K extends ArraySectionKey>(
    section: K,
    id: string,
    field: keyof MappedPortfolioItem[K],
    value: string
  ) => {
    setPortfolioData(prev => ({
      ...prev,
      [section]: prev[section].map(item =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  }, [setPortfolioData]);

  const handleAddItem = useCallback(<K extends ArraySectionKey>(section: K, newItem: MappedPortfolioItem[K]) => {
    setPortfolioData(prev => ({
      ...prev,
      [section]: [...prev[section], newItem],
    }));
  }, [setPortfolioData]);

  const handleRemoveItem = useCallback((section: ArraySectionKey, id: string) => {
    setPortfolioData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id),
    }));
  }, [setPortfolioData]);
  
  const handleSkillsChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      const skillsArray = e.target.value.split(',').map(skill => skill.trim());
      setPortfolioData(prev => ({ ...prev, skills: skillsArray }));
  }, [setPortfolioData]);
  
  return (
    <div className="space-y-8">
      <Section title="Personal Information">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Full Name</label><Input name="name" value={portfolioData.personalInfo.name} onChange={handlePersonalInfoChange} /></div>
          <div><label className="block text-sm font-medium mb-1">Professional Title</label><Input name="title" value={portfolioData.personalInfo.title} onChange={handlePersonalInfoChange} /></div>
          <div><label className="block text-sm font-medium mb-1">Email</label><Input type="email" name="email" value={portfolioData.personalInfo.email} onChange={handlePersonalInfoChange} /></div>
          <div><label className="block text-sm font-medium mb-1">Phone</label><Input type="tel" name="phone" value={portfolioData.personalInfo.phone} onChange={handlePersonalInfoChange} /></div>
          <div><label className="block text-sm font-medium mb-1">LinkedIn URL</label><Input name="linkedin" value={portfolioData.personalInfo.linkedin} onChange={handlePersonalInfoChange} /></div>
          <div><label className="block text-sm font-medium mb-1">GitHub URL</label><Input name="github" value={portfolioData.personalInfo.github} onChange={handlePersonalInfoChange} /></div>
          <div className="sm:col-span-2"><label className="block text-sm font-medium mb-1">Portfolio/Website URL</label><Input name="website" value={portfolioData.personalInfo.website} onChange={handlePersonalInfoChange} /></div>
          <div className="sm:col-span-2">
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium">Professional Summary</label>
            </div>
            <Textarea name="summary" value={portfolioData.personalInfo.summary} onChange={handlePersonalInfoChange} />
          </div>
        </div>
      </Section>

      <Section title="Work Experience">
        <div className="space-y-6">
          {portfolioData.experience.map((exp) => (
            <div key={exp.id} className="p-4 border border-slate-200 rounded-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Role</label><Input value={exp.role} onChange={e => handleItemChange('experience', exp.id, 'role', e.target.value)} /></div>
                <div><label className="block text-sm font-medium mb-1">Company</label><Input value={exp.company} onChange={e => handleItemChange('experience', exp.id, 'company', e.target.value)} /></div>
                <div><label className="block text-sm font-medium mb-1">Start Date</label><Input value={exp.startDate} onChange={e => handleItemChange('experience', exp.id, 'startDate', e.target.value)} /></div>
                <div><label className="block text-sm font-medium mb-1">End Date</label><Input value={exp.endDate} onChange={e => handleItemChange('experience', exp.id, 'endDate', e.target.value)} /></div>
                <div className="sm:col-span-2">
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-medium">Description</label>
                  </div>
                  <Textarea value={exp.description} onChange={e => handleItemChange('experience', exp.id, 'description', e.target.value)} />
                </div>
              </div>
               <button onClick={() => handleRemoveItem('experience', exp.id)} className="mt-4 text-red-500 hover:text-red-700 text-sm flex items-center gap-1"><TrashIcon className="w-4 h-4"/>Remove</button>
            </div>
          ))}
          <button onClick={() => handleAddItem('experience', { id: `exp${Date.now()}`, role: '', company: '', startDate: '', endDate: '', description: '' })} className="text-slate-600 hover:text-slate-900 font-semibold text-sm flex items-center gap-1.5"><PlusIcon className="w-4 h-4"/>Add Experience</button>
        </div>
      </Section>
      
      <Section title="Education">
        <div className="space-y-6">
          {portfolioData.education.map((edu) => (
            <div key={edu.id} className="p-4 border border-slate-200 rounded-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Institution</label><Input value={edu.institution} onChange={e => handleItemChange('education', edu.id, 'institution', e.target.value)} /></div>
                <div><label className="block text-sm font-medium mb-1">Degree/Certificate</label><Input value={edu.degree} onChange={e => handleItemChange('education', edu.id, 'degree', e.target.value)} /></div>
                <div><label className="block text-sm font-medium mb-1">Start Date</label><Input value={edu.startDate} onChange={e => handleItemChange('education', edu.id, 'startDate', e.target.value)} /></div>
                <div><label className="block text-sm font-medium mb-1">End Date</label><Input value={edu.endDate} onChange={e => handleItemChange('education', edu.id, 'endDate', e.target.value)} /></div>
              </div>
              <button onClick={() => handleRemoveItem('education', edu.id)} className="mt-4 text-red-500 hover:text-red-700 text-sm flex items-center gap-1"><TrashIcon className="w-4 h-4"/>Remove</button>
            </div>
          ))}
          <button onClick={() => handleAddItem('education', {id: `edu${Date.now()}`, institution: '', degree: '', startDate: '', endDate: ''})} className="text-slate-600 hover:text-slate-900 font-semibold text-sm flex items-center gap-1.5"><PlusIcon className="w-4 h-4"/>Add Education</button>
        </div>
      </Section>
      
      <Section title="Projects">
        <div className="space-y-6">
          {portfolioData.projects.map((proj) => (
            <div key={proj.id} className="p-4 border border-slate-200 rounded-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2"><label className="block text-sm font-medium mb-1">Project Name</label><Input value={proj.name} onChange={e => handleItemChange('projects', proj.id, 'name', e.target.value)} /></div>
                <div className="sm:col-span-2"><label className="block text-sm font-medium mb-1">Description</label><Textarea value={proj.description} onChange={e => handleItemChange('projects', proj.id, 'description', e.target.value)} /></div>
                <div><label className="block text-sm font-medium mb-1">Technologies</label><Input placeholder="Comma-separated" value={proj.technologies} onChange={e => handleItemChange('projects', proj.id, 'technologies', e.target.value)} /></div>
                <div><label className="block text-sm font-medium mb-1">Project Link</label><Input value={proj.link} onChange={e => handleItemChange('projects', proj.id, 'link', e.target.value)} /></div>
              </div>
              <button onClick={() => handleRemoveItem('projects', proj.id)} className="mt-4 text-red-500 hover:text-red-700 text-sm flex items-center gap-1"><TrashIcon className="w-4 h-4"/>Remove</button>
            </div>
          ))}
          <button onClick={() => handleAddItem('projects', {id: `proj${Date.now()}`, name: '', description: '', technologies: '', link: ''})} className="text-slate-600 hover:text-slate-900 font-semibold text-sm flex items-center gap-1.5"><PlusIcon className="w-4 h-4"/>Add Project</button>
        </div>
      </Section>

      <Section title="Skills">
        <div>
          <label className="block text-sm font-medium mb-1">Skills</label>
          <Input 
            placeholder="Enter skills, separated by commas"
            value={portfolioData.skills.join(', ')} 
            onChange={handleSkillsChange} />
          <p className="text-xs text-slate-500 mt-1">Comma-separated list (e.g., React, Node.js, Figma)</p>
        </div>
      </Section>
    </div>
  );
};