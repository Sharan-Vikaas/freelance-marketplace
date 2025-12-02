import React, { useState } from 'react';

// ==================== VALIDATION FUNCTIONS ====================

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const validateJobForm = (data) => {
  const errors = {};

  if (!data.job_title || data.job_title.length < 3) {
    errors.job_title = 'Job title must be at least 3 characters';
  }

  if (!data.work_type) {
    errors.work_type = 'Please select a work type';
  }

  if (data.skills.length === 0) {
    errors.skills = 'Select at least one skill';
  }

  if (!data.experience_level) {
    errors.experience_level = 'Please select an experience level';
  }

  if (!data.budget_type) {
    errors.budget_type = 'Please select a budget type';
  }

  if (data.budget_min < 0) {
    errors.budget_min = 'Minimum budget must be positive';
  }

  if (data.budget_max < 0) {
    errors.budget_max = 'Maximum budget must be positive';
  }

  if (data.budget_max < data.budget_min) {
    errors.budget_max = 'Maximum budget must be greater than or equal to minimum budget';
  }

  if (!data.project_duration) {
    errors.project_duration = 'Please select project duration';
  }

  if (!data.description || data.description.length < 50) {
    errors.description = 'Description must be at least 50 characters';
  }

  if (!validateEmail(data.client_contact_email)) {
    errors.client_contact_email = 'Invalid email address';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};

const validateFreelancerForm = (data) => {
  const errors = {};

  if (!data.name || data.name.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!data.headline || data.headline.length < 10) {
    errors.headline = 'Headline must be at least 10 characters';
  }

  if (data.work_type.length === 0) {
    errors.work_type = 'Select at least one work type';
  }

  if (data.skills.length === 0) {
    errors.skills = 'Select at least one skill';
  }

  if (!data.experience_level) {
    errors.experience_level = 'Please select an experience level';
  }

  if (data.min_rate < 0) {
    errors.min_rate = 'Minimum rate must be positive';
  }

  if (data.max_rate < 0) {
    errors.max_rate = 'Maximum rate must be positive';
  }

  if (data.max_rate < data.min_rate) {
    errors.max_rate = 'Maximum rate must be greater than or equal to minimum rate';
  }

  if (data.tools.length === 0) {
    errors.tools = 'Select at least one tool';
  }

  if (data.portfolio_links.length === 0) {
    errors.portfolio_links = 'Add at least one portfolio link';
  } else {
    const invalidLinks = data.portfolio_links.filter(link => !validateURL(link));
    if (invalidLinks.length > 0) {
      errors.portfolio_links = 'All portfolio links must be valid URLs';
    }
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};

// ==================== DATA CONSTANTS ====================

const SKILLS = [
  'React', 'Vue', 'Angular', 'Node.js', 'Python', 'Django', 'FastAPI',
  'TypeScript', 'JavaScript', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker',
  'Kubernetes', 'GraphQL', 'REST API', 'UI/UX Design', 'Figma', 'Tailwind CSS',
  'Next.js', 'Express.js', 'Redis', 'CI/CD', 'Git', 'Agile'
];

const TOOLS = [
  'VS Code', 'IntelliJ IDEA', 'Postman', 'Figma', 'Sketch', 'Adobe XD',
  'Jira', 'Trello', 'Slack', 'GitHub', 'GitLab', 'Bitbucket',
  'Docker Desktop', 'Terraform', 'Jenkins', 'CircleCI', 'Notion'
];

const WORK_TYPES = [
  'Full-Stack Development',
  'Frontend Development',
  'Backend Development',
  'Mobile Development',
  'UI/UX Design',
  'DevOps',
  'Data Science',
  'Machine Learning',
  'Quality Assurance',
  'Product Management'
];

const EXPERIENCE_LEVELS = [
  { value: 'junior', label: 'Junior (0-2 years)' },
  { value: 'mid', label: 'Mid-Level (3-5 years)' },
  { value: 'senior', label: 'Senior (5+ years)' }
];

const BUDGET_TYPES = [
  { value: 'fixed', label: 'Fixed Price' },
  { value: 'hourly', label: 'Hourly Rate' }
];

const PROJECT_DURATIONS = [
  { value: '1w', label: '1 Week' },
  { value: '1m', label: '1 Month' },
  { value: '3m', label: '3 Months' },
  { value: 'long_term', label: 'Long Term (6+ months)' }
];

// ==================== REUSABLE COMPONENTS ====================

const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-6">
    <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
    {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
  </div>
);

const Input = ({ label, error, ...props }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label}
      {props.required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <input
      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
        error ? 'border-red-500' : 'border-gray-300'
      }`}
      {...props}
    />
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const Select = ({ label, options, error, ...props }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label}
      {props.required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <select
      className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
        error ? 'border-red-500' : 'border-gray-300'
      }`}
      {...props}
    >
      <option value="">Select...</option>
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const MultiSelect = ({ label, options, value, onChange, error, required }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOption = (option) => {
    const newValue = value.includes(option)
      ? value.filter(v => v !== option)
      : [...value, option];
    onChange(newValue);
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full px-4 py-2 border rounded-lg text-left focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
            error ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          {value.length === 0 ? (
            <span className="text-gray-400">Select options...</span>
          ) : (
            <span className="text-gray-900">{value.length} selected</span>
          )}
        </button>
        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
            {options.map(option => (
              <label
                key={option}
                className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={value.includes(option)}
                  onChange={() => toggleOption(option)}
                  className="mr-3 h-4 w-4 text-blue-600 rounded"
                />
                <span className="text-sm text-gray-900">{option}</span>
              </label>
            ))}
          </div>
        )}
      </div>
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {value.map(item => (
            <span
              key={item}
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
            >
              {item}
              <button
                type="button"
                onClick={() => toggleOption(item)}
                className="ml-2 text-blue-600 hover:text-blue-800"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

// ==================== JOB INTAKE FORM ====================

const JobIntakeForm = () => {
  const [formData, setFormData] = useState({
    job_title: '',
    work_type: '',
    skills: [],
    experience_level: '',
    budget_type: '',
    budget_min: '',
    budget_max: '',
    project_duration: '',
    description: '',
    client_contact_email: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleSubmit = async () => {
  setErrors({});

  const parseData = {
    ...formData,
    budget_min: parseFloat(formData.budget_min) || 0,
    budget_max: parseFloat(formData.budget_max) || 0
  };

  const { isValid, errors: validationErrors } = validateJobForm(parseData);

  if (!isValid) {
    setErrors(validationErrors);
    return;
  }

  try {
    const res = await fetch("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parseData),
    });

    if (!res.ok) {
      throw new Error("Failed to submit job");
    }

    alert("Job posted successfully!");
  } catch (err) {
    console.error(err);
    alert("Something went wrong submitting the job.");
  }
};


  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8">
        <SectionHeader
          title="Post a Job"
          subtitle="Fill out the details below to find the perfect freelancer"
        />

        <div>
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Job Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Input
                  label="Job Title"
                  type="text"
                  value={formData.job_title}
                  onChange={(e) => handleChange('job_title', e.target.value)}
                  placeholder="e.g., Senior React Developer"
                  error={errors.job_title}
                  required
                />
              </div>
              <Select
                label="Work Type"
                options={WORK_TYPES.map(wt => ({ value: wt, label: wt }))}
                value={formData.work_type}
                onChange={(e) => handleChange('work_type', e.target.value)}
                error={errors.work_type}
                required
              />
              <Select
                label="Experience Level"
                options={EXPERIENCE_LEVELS}
                value={formData.experience_level}
                onChange={(e) => handleChange('experience_level', e.target.value)}
                error={errors.experience_level}
                required
              />
            </div>
            <MultiSelect
              label="Required Skills"
              options={SKILLS}
              value={formData.skills}
              onChange={(value) => handleChange('skills', value)}
              error={errors.skills}
              required
            />
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Budget & Timeline</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Budget Type"
                options={BUDGET_TYPES}
                value={formData.budget_type}
                onChange={(e) => handleChange('budget_type', e.target.value)}
                error={errors.budget_type}
                required
              />
              <Select
                label="Project Duration"
                options={PROJECT_DURATIONS}
                value={formData.project_duration}
                onChange={(e) => handleChange('project_duration', e.target.value)}
                error={errors.project_duration}
                required
              />
              <Input
                label={formData.budget_type === 'hourly' ? 'Min Hourly Rate ($)' : 'Min Budget ($)'}
                type="number"
                value={formData.budget_min}
                onChange={(e) => handleChange('budget_min', e.target.value)}
                placeholder="0"
                error={errors.budget_min}
                required
              />
              <Input
                label={formData.budget_type === 'hourly' ? 'Max Hourly Rate ($)' : 'Max Budget ($)'}
                type="number"
                value={formData.budget_max}
                onChange={(e) => handleChange('budget_max', e.target.value)}
                placeholder="0"
                error={errors.budget_max}
                required
              />
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Project Description</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description <span className="text-red-500 ml-1">*</span>
              </label>
              <textarea
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                  errors.description ? 'border-red-500' : 'border-gray-300'
                }`}
                rows={6}
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Describe your project requirements, goals, and any specific expectations..."
              />
              {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
            </div>
            <Input
              label="Contact Email"
              type="email"
              value={formData.client_contact_email}
              onChange={(e) => handleChange('client_contact_email', e.target.value)}
              placeholder="your.email@company.com"
              error={errors.client_contact_email}
              required
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition shadow-md hover:shadow-lg"
          >
            Post Job
          </button>
        </div>
      </div>
    </div>
  );
};

// ==================== FREELANCER INTAKE FORM ====================

const FreelancerIntakeForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    headline: '',
    work_type: [],
    skills: [],
    experience_level: '',
    availability: true,
    min_rate: '',
    max_rate: '',
    tools: [],
    portfolio_links: ['']
  });
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handlePortfolioChange = (index, value) => {
    const newLinks = [...formData.portfolio_links];
    newLinks[index] = value;
    handleChange('portfolio_links', newLinks);
  };

  const addPortfolioLink = () => {
    handleChange('portfolio_links', [...formData.portfolio_links, '']);
  };

  const removePortfolioLink = (index) => {
    const newLinks = formData.portfolio_links.filter((_, i) => i !== index);
    handleChange('portfolio_links', newLinks.length ? newLinks : ['']);
  };

  const handleSubmit = async () => {
  setErrors({});

  const parseData = {
    ...formData,
    min_rate: parseFloat(formData.min_rate) || 0,
    max_rate: parseFloat(formData.max_rate) || 0,
    portfolio_links: formData.portfolio_links.filter(link => link.trim() !== "")
  };

  const { isValid, errors: validationErrors } = validateFreelancerForm(parseData);

  if (!isValid) {
    setErrors(validationErrors);
    return;
  }

  try {
    const res = await fetch("/api/freelancers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parseData),
    });

    if (!res.ok) {
      throw new Error("Failed to submit freelancer profile");
    }

    alert("Freelancer profile created successfully!");
  } catch (err) {
    console.error(err);
    alert("Something went wrong submitting the profile.");
  }
};


  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8">
        <SectionHeader
          title="Create Your Profile"
          subtitle="Showcase your skills and connect with amazing clients"
        />

        <div>
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="John Doe"
                error={errors.name}
                required
              />
              <Select
                label="Experience Level"
                options={EXPERIENCE_LEVELS}
                value={formData.experience_level}
                onChange={(e) => handleChange('experience_level', e.target.value)}
                error={errors.experience_level}
                required
              />
            </div>
            <Input
              label="Professional Headline"
              type="text"
              value={formData.headline}
              onChange={(e) => handleChange('headline', e.target.value)}
              placeholder="e.g., Full-Stack Developer specializing in React & Node.js"
              error={errors.headline}
              required
            />
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Expertise</h3>
            <MultiSelect
              label="Work Types"
              options={WORK_TYPES}
              value={formData.work_type}
              onChange={(value) => handleChange('work_type', value)}
              error={errors.work_type}
              required
            />
            <MultiSelect
              label="Skills"
              options={SKILLS}
              value={formData.skills}
              onChange={(value) => handleChange('skills', value)}
              error={errors.skills}
              required
            />
            <MultiSelect
              label="Tools"
              options={TOOLS}
              value={formData.tools}
              onChange={(value) => handleChange('tools', value)}
              error={errors.tools}
              required
            />
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Availability & Rates</h3>
            <div className="mb-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.availability}
                  onChange={(e) => handleChange('availability', e.target.checked)}
                  className="mr-3 h-5 w-5 text-blue-600 rounded"
                />
                <span className="text-sm font-medium text-gray-700">Available for new projects</span>
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Minimum Hourly Rate ($)"
                type="number"
                value={formData.min_rate}
                onChange={(e) => handleChange('min_rate', e.target.value)}
                placeholder="50"
                error={errors.min_rate}
                required
              />
              <Input
                label="Maximum Hourly Rate ($)"
                type="number"
                value={formData.max_rate}
                onChange={(e) => handleChange('max_rate', e.target.value)}
                placeholder="150"
                error={errors.max_rate}
                required
              />
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Portfolio</h3>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Portfolio Links <span className="text-red-500 ml-1">*</span>
            </label>
            {formData.portfolio_links.map((link, index) => (
              <div key={index} className="flex gap-2 mb-3">
                <input
                  type="url"
                  value={link}
                  onChange={(e) => handlePortfolioChange(index, e.target.value)}
                  placeholder="https://github.com/yourusername"
                  className={`flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
                    errors.portfolio_links ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {formData.portfolio_links.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removePortfolioLink(index)}
                    className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addPortfolioLink}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              + Add Another Link
            </button>
            {errors.portfolio_links && <p className="text-red-500 text-xs mt-1">{errors.portfolio_links}</p>}
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition shadow-md hover:shadow-lg"
          >
            Create Profile
          </button>
        </div>
      </div>
    </div>
  );
};

// ==================== APP ROUTER ====================

export default function App() {
  const [currentForm, setCurrentForm] = useState('job');

  return (
    <div>
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center space-x-8 py-4">
            <button
              onClick={() => setCurrentForm('job')}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                currentForm === 'job'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Post a Job
            </button>
            <button
              onClick={() => setCurrentForm('freelancer')}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                currentForm === 'freelancer'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Create Freelancer Profile
            </button>
          </div>
        </div>
      </nav>

      {currentForm === 'job' ? <JobIntakeForm /> : <FreelancerIntakeForm />}
    </div>
  );
}