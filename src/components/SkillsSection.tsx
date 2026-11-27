import React from 'react';

interface TechItem {
  name: string;
  description: string;
}

const ALL_TECH: TechItem[] = [
  {
    name: 'Python',
    description: 'Primary engineering language for algorithms, machine learning pipelines, and backend architectures.'
  },
  {
    name: 'Computer Vision',
    description: 'Face recognition, feature extraction, image transformations, and automated video feed processing.'
  },
  {
    name: 'YOLOv8',
    description: 'Real-time edge object detection and custom surveillance model training for DVR CCTV camera feeds.'
  },
  {
    name: 'PyTorch',
    description: 'Deep learning neural network architectures, tensor computation, and transfer learning models.'
  },
  {
    name: 'Flask',
    description: 'Scalable RESTful microservices, API routing, JSON serialization, and model inference endpoints.'
  },
  {
    name: 'Scikit-Learn',
    description: 'Predictive statistical models, regression classifiers, data preprocessing, and hyperparameter tuning.'
  },
  {
    name: 'MySQL',
    description: 'Relational database schema design, automated database triggers, stored procedures, and ACID compliance.'
  },
  {
    name: 'MongoDB',
    description: 'NoSQL document database architectures, flexible JSON schemas, and unstructured data storage.'
  },
  {
    name: 'Microsoft Power BI',
    description: 'Business intelligence reporting, dynamic DAX modeling, data relationships, and executive dashboards.'
  },
  {
    name: 'Tableau',
    description: 'Interactive visual analytics, exploratory distribution dashboards, and multi-source data reporting.'
  },
  {
    name: 'Pandas',
    description: 'Structured dataset manipulation, ETL pipeline automation, statistical cleaning, and dataframes.'
  },
  {
    name: 'NumPy',
    description: 'High-performance scientific computing, multi-dimensional array operations, and matrix algebra.'
  },
  {
    name: 'Git',
    description: 'Distributed version control, branching strategies, collaborative workflows, and repository management.'
  },
  {
    name: 'Linux',
    description: 'Operating system environments, shell scripting, process orchestration, and server administration.'
  },
  {
    name: 'Excel',
    description: 'Advanced quantitative modeling, spreadsheet analysis, formula automation, and operational analytics.'
  },
  {
    name: 'Matplotlib',
    description: 'Data visualization, model validation loss curves, scatter matrices, and scientific metric plotting.'
  },
  {
    name: 'Seaborn',
    description: 'Statistical graphics, correlation matrix heatmaps, and exploratory distribution visualization.'
  },
  {
    name: 'SDLC & Agile',
    description: 'Iterative sprint lifecycles, structured release management, and test-driven validation methodologies.'
  }
];

export const SkillsSection: React.FC = () => {
  return (
    <section id="stack" className="py-10 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t-2 border-[#121212] scroll-rise">
      {/* Header */}
      <div className="mb-12">
        <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-[#121212] uppercase tracking-tight">
          Tech Stack
        </h2>
      </div>

      {/* Clean, Bold, Distinctive Neo-Brutalist Grid (Compact & 2-Col on Mobile) */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {ALL_TECH.map((tech) => (
          <div
            key={tech.name}
            className="neo-box p-3.5 sm:p-6 bg-white space-y-1.5 sm:space-y-2.5 transition-all duration-150 hover:bg-[#FFE500]"
          >
            <h3 className="font-heading font-black text-sm sm:text-xl text-[#121212] uppercase tracking-tight">
              {tech.name}
            </h3>
            <p className="font-sans text-[11px] sm:text-sm text-[#333] font-medium leading-relaxed">
              {tech.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
