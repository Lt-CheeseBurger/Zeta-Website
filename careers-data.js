/* Join Us job openings. Edit this file to add, remove or move roles.
   division: must match an id in "divisions". Each role needs a unique "id".
   Role descriptions are drafts based on the Company and Services pages: review with staff before publishing. */
window.ZETA_CAREERS = {
    applyEmail: 'sales@zetasb.com.my',
    /* Job portals shown under the heading. Replace a url with Zeta's own company page when available. */
    channels: [
        { name: 'MyFutureJobs', url: 'https://myfuturejobs.gov.my/' },
        { name: 'Jobstreet', url: 'https://my.jobstreet.com/companies/zeta-integrated-solution-168552977136751' },
        { name: 'LinkedIn', url: 'https://www.linkedin.com/' }
    ],
    divisions: [
        { id: 'software', label: 'Software Development' },
        { id: 'infra', label: 'Networking & Infrastructure' },
        { id: 'support', label: 'Maintenance & Support' },
        { id: 'business', label: 'Projects & Business' }
    ],
    jobs: [
        {
            id: 'software-engineer',
            division: 'software',
            title: 'Software Engineer',
            location: 'Shah Alam HQ',
            shortLocation: 'Shah Alam HQ',
            responsibilities: [
                'Design, develop and customise web-based enterprise systems such as ERP, e-procurement, revenue management and cooperative systems.',
                'Build and maintain public digital service portals and workflow automation for government and private sector clients.',
                'Write clean, secure and well-documented code following industry best practices and project governance.',
                'Support system testing, deployment and user acceptance with the project team.',
                'Provide technical fixes and enhancements for systems under maintenance.'
            ],
            requirements: [
                'Diploma or degree in Computer Science, Information Technology or a related field.',
                '2 years or more of experience in web or enterprise application development.',
                'Good knowledge of relational databases (e.g. MySQL, PostgreSQL, SQL Server) and modern open-source technologies.',
                'Understanding of secure coding practices and version control (Git).',
                'Fresh graduates with strong projects or internship experience are welcome to apply.'
            ]
        },
        {
            id: 'business-analyst',
            division: 'software',
            title: 'Business Analyst (Enterprise Systems)',
            location: 'Shah Alam HQ / Client sites',
            shortLocation: 'Shah Alam HQ',
            responsibilities: [
                'Gather and analyse requirements from government agencies and enterprise clients.',
                'Prepare system specifications, process flows, user stories and test scenarios.',
                'Work closely with developers and testers to ensure solutions match what the client needs.',
                'Conduct demos, user training and user acceptance testing.',
                'Manage change requests and keep project documentation up to date.'
            ],
            requirements: [
                'Degree in Information Technology, Information Systems, Business or a related field.',
                'Minimum 2 years of experience as a business analyst or system analyst.',
                'Strong documentation, communication and presentation skills in English and Bahasa Malaysia.',
                'Experience with public sector systems, ERP or procurement platforms is an added advantage.'
            ]
        },
        {
            id: 'qa-engineer',
            division: 'software',
            title: 'QA / Test Engineer',
            location: 'Shah Alam HQ',
            shortLocation: 'Shah Alam HQ',
            responsibilities: [
                'Plan and execute functional, regression and user acceptance tests for delivered systems.',
                'Write test cases and test reports based on system specifications.',
                'Log, track and verify defects with the development team.',
                'Help improve testing procedures and release quality across projects.'
            ],
            requirements: [
                'Diploma or degree in Computer Science, Information Technology or a related field.',
                'Experience in software testing is preferred; fresh graduates are welcome.',
                'Attention to detail and a methodical approach to problem solving.',
                'Knowledge of test automation tools is an added advantage.'
            ]
        },
        {
            id: 'data-migration-engineer',
            division: 'software',
            title: 'Data Migration Engineer',
            location: 'Shah Alam HQ',
            shortLocation: 'Shah Alam HQ',
            responsibilities: [
                'Plan and carry out data migration for legacy and new systems, including data mapping, cleansing, transformation and validation.',
                'Write scripts and queries to extract, convert and load data accurately.',
                'Reconcile migrated data with source systems and report any gaps.',
                'Work with clients to preserve data integrity and minimise disruption during cut-over.'
            ],
            requirements: [
                'Degree or diploma in Information Technology, Computer Science or a related field.',
                'Strong SQL skills and experience with at least one scripting language (e.g. Python).',
                'Experience with ETL tools or large dataset handling is an added advantage.',
                'Careful, organised and comfortable working with sensitive data.'
            ]
        }
    ]
};
