import React from 'react';
import ModuleListLayout from '../components/ModuleListLayout.jsx';

export const Publications = () => {
  const columns = ['Title', 'Authors', 'Journal', 'Volume/Issue', 'Impact Factor', 'Year'];
  return (
    <ModuleListLayout 
      name="Publications" 
      columns={columns}
      description="Manage peer-reviewed journal papers, academic writeups, and Scopus index entries."
    />
  );
};

export const Conferences = () => {
  const columns = ['Paper Title', 'Conference Name', 'Organizer', 'Venue', 'Date', 'Status'];
  return (
    <ModuleListLayout 
      name="Conferences" 
      columns={columns}
      description="Register paper representations and conference proceeding publications."
    />
  );
};

export const Books = () => {
  const columns = ['Book Title', 'Chapter Title', 'Authors', 'Publisher', 'ISBN', 'Year'];
  return (
    <ModuleListLayout 
      name="Books / Book Chapters" 
      columns={columns}
      description="Track institutional textbooks, edited volumes, and chapter contributions."
    />
  );
};

export const Patents = () => {
  const columns = ['Title', 'Inventors', 'Application No', 'Status', 'Country', 'Date'];
  return (
    <ModuleListLayout 
      name="Patents" 
      columns={columns}
      description="Document intellectual property disclosures, applications, and granted certificates."
    />
  );
};

export const ConsultancyProjects = () => {
  const columns = ['Title', 'Client', 'Principal Investigator', 'Budget', 'Duration', 'Status'];
  return (
    <ModuleListLayout 
      name="Consultancy Projects" 
      columns={columns}
      description="Track industrial consultation services, client agreements, and consultancy deliverables."
    />
  );
};

export const FundedProjects = () => {
  const columns = ['Title', 'Funding Agency', 'Principal Investigator', 'Grant Amount', 'Duration', 'Status'];
  return (
    <ModuleListLayout 
      name="Funded Projects" 
      columns={columns}
      description="Manage sponsored research budgets, grants received, and active investigators."
    />
  );
};

export const ResearchScholars = () => {
  const columns = ['Scholar Name', 'Registration No', 'Guide/Supervisor', 'Department', 'Domain', 'Status'];
  return (
    <ModuleListLayout 
      name="Research Scholars" 
      columns={columns}
      description="Maintain supervisor guide maps, ph.d registrations, and progress journals."
    />
  );
};

export const ResearchSupervisors = () => {
  const columns = ['Guide Name', 'Designation', 'Department', 'Specialization', 'Active Scholars', 'Vacancies'];
  return (
    <ModuleListLayout 
      name="Research Supervisors" 
      columns={columns}
      description="List department supervisors, current guiding rosters, and vacant research slots."
    />
  );
};

export const ResearchAwards = () => {
  const columns = ['Award Name', 'Awardee Name', 'Awarding Body', 'Category', 'Year'];
  return (
    <ModuleListLayout 
      name="Research Awards" 
      columns={columns}
      description="Log research awards, internal and external cash prizes, and faculty honors."
    />
  );
};
