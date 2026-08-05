import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, Users, FolderGit2, Flame } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { githubStats, buildContributionGrid } from '../data/portfolio';
import { staggerContainer, staggerItem, viewportOnce, fadeUp } from '../animations/variants';

const heatColors = [
  'bg-white/5',
  'bg-primary/25',
  'bg-primary/45',
  'bg-primary/70',
  'bg-accent',
];

export default function GitHubSection() {
  const grid = useMemo(() => buildContributionGrid(), []);

  const stats = [
    { label: 'Repositories', value: String(githubStats.repos), icon: FolderGit2, color: 'text-primary' },
    { label: 'Stars', value: githubStats.stars.toLocaleString(), icon: Star, color: 'text-yellow-400' },
    { label: 'Followers', value: githubStats.followers.toLocaleString(), icon: Users, color: 'text-accent' },
    { label: 'Contributions', value: githubStats.contributions.toLocaleString(), icon: Flame, color: 'text-success' },
  ];

  return (
    <section id="github" className="relative py-32 section-pad overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-purple-accent/8 blur-[130px] pointer-events-none" />

      <div className="container-max relative">
        <SectionHeading
          index="06"
          eyebrow="Open Source"
          title={
            <>
              <span className="gradient-text">GitHub</span> Activity
            </>
          }
          description="I build in the open. Here's a snapshot of what I've shipped, contributed to, and shared with the community."
        />

        {/* stat cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={staggerItem}
              className="glass-card p-5 text-center group hover:bg-white/[0.05] transition-colors"
            >
              <s.icon className={`mx-auto mb-3 ${s.color} group-hover:scale-110 transition-transform`} size={26} />
              <Counter value={s.value} />
              <div className="text-xs uppercase tracking-wider text-text-secondary mt-1">
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* contribution graph */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-2 glass-card p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Flame size={18} className="text-success" />
                <h3 className="font-semibold">Contribution Graph</h3>
              </div>
              <span className="font-mono text-xs text-text-secondary">
                {githubStats.contributions.toLocaleString()} contributions this year
              </span>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="flex gap-[3px] min-w-[640px]">
                {grid.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px]">
                    {week.map((day, di) => (
                      <motion.div
                        key={di}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={viewportOnce}
                        transition={{ delay: (wi * 7 + di) * 0.001, duration: 0.3 }}
                        className={`w-[11px] h-[11px] rounded-[3px] ${heatColors[day]}`}
                        title={`${day} contributions`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 mt-4 text-xs text-text-secondary">
              <span>Less</span>
              {heatColors.map((c, i) => (
                <div key={i} className={`w-[11px] h-[11px] rounded-[3px] ${c}`} />
              ))}
              <span>More</span>
            </div>
          </motion.div>

          {/* languages */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="glass-card p-6"
          >
            <h3 className="font-semibold mb-5">Top Languages</h3>
            {/* stacked bar */}
            <div className="flex h-2.5 w-full rounded-full overflow-hidden mb-5">
              {githubStats.topLanguages.map((lang) => (
                <motion.div
                  key={lang.name}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${lang.value}%` }}
                  viewport={viewportOnce}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  style={{ background: lang.color }}
                  title={`${lang.name} ${lang.value}%`}
                />
              ))}
            </div>
            <ul className="space-y-2.5">
              {githubStats.topLanguages.map((lang) => (
                <li key={lang.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: lang.color }} />
                    <span className="text-text-secondary">{lang.name}</span>
                  </span>
                  <span className="font-mono text-text-secondary">{lang.value}%</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* repos */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-6"
        >
          {githubStats.repos_list.map((repo) => (
            <motion.a
              key={repo.name}
              href={`https://github.com/${githubStats.username}/${repo.name}`}
              target="_blank"
              rel="noopener noreferrer"
              variants={staggerItem}
              whileHover={{ y: -4 }}
              data-cursor="open"
              className="group glass-card p-4 hover:bg-white/[0.05] transition-colors"
            >
              {/* <div className="flex items-center gap-2 mb-3">
                <Github size={14} className="text-text-secondary" />
                <span className="text-[10px] font-mono text-text-secondary truncate">
                  {githubStats.username}/
                </span>
              </div> */}
              <h4 className="text-sm font-medium text-white truncate mb-3 group-hover:text-primary transition-colors">
                {repo.name}
              </h4>
              <div className="flex items-center justify-between text-xs text-text-secondary">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  {repo.lang}
                </span>
                <span className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Star size={11} /> {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork size={11} /> {repo.forks}
                  </span>
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Counter({ value }: { value: string }) {
  // animate by fading/scaling in; numeric count handled via CSS would need parsing
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={viewportOnce}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="text-2xl md:text-3xl font-bold gradient-text"
    >
      {value}
    </motion.div>
  );
}
