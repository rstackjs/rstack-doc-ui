import type { CSSProperties, FC } from 'react';
import { memo } from 'react';
import {
  descStyle,
  innerContainerStyle,
  titleAndDescStyle,
  titleStyle,
} from '../section-style';
import styles from './index.module.scss';

export type RstackToolSlug =
  | 'rspack'
  | 'rsbuild'
  | 'rslib'
  | 'rspress'
  | 'rsdoctor'
  | 'rstest'
  | 'rslint'
  | 'rstack-cli';

type RstackTool = {
  name: string;
  slug: RstackToolSlug;
  en: string;
  zh: string;
  logo: string;
  url: string;
  domain: string;
};

const RSTACK_TOOLS: RstackTool[] = [
  {
    name: 'Rspack',
    slug: 'rspack',
    en: 'A fast Rust-based bundler for the web, with a modernized webpack API',
    zh: '基于 Rust 编写的高性能 Web 打包工具，提供现代化的 webpack API',
    logo: 'https://assets.rspack.rs/rspack/rspack-logo.svg',
    url: 'https://rspack.rs',
    domain: 'rspack.rs',
  },
  {
    name: 'Rsbuild',
    slug: 'rsbuild',
    en: 'A fast, extensible build tool for modern web development, powered by Rspack',
    zh: '基于 Rspack 的现代 Web 构建工具，快速且易于扩展',
    logo: 'https://assets.rspack.rs/rsbuild/rsbuild-logo.svg',
    url: 'https://rsbuild.rs',
    domain: 'rsbuild.rs',
  },
  {
    name: 'Rslib',
    slug: 'rslib',
    en: 'An Rsbuild-based development tool that makes it easy to create JavaScript libraries',
    zh: '基于 Rsbuild 的库开发工具，以简单的方式创建 JavaScript 库',
    logo: 'https://assets.rspack.rs/rslib/rslib-logo.svg',
    url: 'https://rslib.rs',
    domain: 'rslib.rs',
  },
  {
    name: 'Rspress',
    slug: 'rspress',
    en: 'An Rsbuild-based static site generator for creating documentation sites',
    zh: '基于 Rsbuild 的静态站点生成器，用于创建优雅的文档站点',
    logo: 'https://assets.rspack.rs/rspress/rspress-logo-480x480.png',
    url: 'https://rspress.rs',
    domain: 'rspress.rs',
  },
  {
    name: 'Rsdoctor',
    slug: 'rsdoctor',
    en: 'An AI-friendly build analyzer that makes the build process transparent',
    zh: 'AI 友好的构建分析工具，使构建流程变得透明、可预测和可优化',
    logo: 'https://assets.rspack.rs/rsdoctor/rsdoctor-logo-480x480.png',
    url: 'https://rsdoctor.rs',
    domain: 'rsdoctor.rs',
  },
  {
    name: 'Rstest',
    slug: 'rstest',
    en: 'A JavaScript testing framework powered by Rspack, with a Jest-compatible API',
    zh: '基于 Rspack 的 JavaScript 测试框架，兼容 Jest API',
    logo: 'https://assets.rspack.rs/rstest/rstest-logo.svg',
    url: 'https://rstest.rs',
    domain: 'rstest.rs',
  },
  {
    name: 'Rslint',
    slug: 'rslint',
    en: 'A high-performance, ESLint-compatible linter for JavaScript and TypeScript',
    zh: '高性能 JavaScript 和 TypeScript 代码检查工具，兼容 ESLint 生态',
    logo: 'https://assets.rspack.rs/rslint/rslint-logo.svg',
    url: 'https://rslint.rs',
    domain: 'rslint.rs',
  },
  {
    name: 'Rstack CLI',
    slug: 'rstack-cli',
    en: 'One CLI that covers development, builds, testing, linting, and formatting',
    zh: '统一的命令行工具，覆盖开发、构建、测试、Lint 和格式化',
    logo: 'https://assets.rspack.rs/rspack/rspack-claw-logo.svg',
    url: 'https://rstack.rs',
    domain: 'rstack.rs',
  },
];

const RSTACK_DESC = {
  en: 'The fast, unified JavaScript toolchain for developers and agents',
  zh: '高性能、一体化的 JavaScript 工具链，为开发者与 Agent 打造',
};

export type ToolStackGridCssVars = {
  '--rs-tool-stack-grid-bg'?: string;
  '--rs-tool-stack-grid-border-color'?: string;
  '--rs-tool-stack-grid-max-width'?: string;
  '--rs-tool-stack-grid-radius'?: string;
  '--rs-tool-stack-grid-desc-color'?: string;
};

export type ToolStackGridStyle = CSSProperties & ToolStackGridCssVars;

export type ToolStackGridProps = {
  lang?: string;
  current?: RstackToolSlug;
  bordered?: boolean;
  className?: string;
  style?: ToolStackGridStyle;
};

export const ToolStackGrid: FC<ToolStackGridProps> = memo(
  ({ lang = 'en', current, bordered = true, className, style }) => {
    const locale = lang === 'zh' ? 'zh' : 'en';
    const rootClassName = [
      styles.root,
      !bordered && styles.borderless,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={rootClassName} style={style}>
        {RSTACK_TOOLS.map(tool => {
          const isCurrent = tool.slug === current;
          return (
            <a
              key={tool.slug}
              href={tool.url}
              target="_blank"
              rel="noreferrer"
              data-tool={tool.slug}
              data-current={isCurrent ? 'true' : undefined}
              className={styles.tool}
            >
              {!isCurrent && (
                <span aria-hidden className={styles.arrow}>
                  ↗
                </span>
              )}
              <img
                src={tool.logo}
                alt=""
                loading="lazy"
                className={styles.logo}
              />
              <div className={styles.meta}>
                <h3 className={styles.name}>{tool.name}</h3>
                <span className={styles.domain}>{tool.domain}</span>
              </div>
              <p className={styles.desc}>{tool[locale]}</p>
            </a>
          );
        })}
      </div>
    );
  },
);

ToolStackGrid.displayName = 'ToolStackGrid';

export type ToolStackProps = {
  lang?: string;
  current?: RstackToolSlug;
  className?: string;
  style?: ToolStackGridStyle;
};

export const ToolStack: FC<ToolStackProps> = memo(
  ({ lang = 'en', current, className, style }) => {
    const locale = lang === 'zh' ? 'zh' : 'en';
    const containerClassName = [innerContainerStyle, className]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={containerClassName} style={style}>
        <div className={titleAndDescStyle}>
          <h1 className={titleStyle}>Rstack</h1>
          <p className={descStyle}>{RSTACK_DESC[locale]}</p>
        </div>
        <ToolStackGrid
          lang={locale}
          current={current}
          className={styles.sectionGrid}
        />
      </div>
    );
  },
);

ToolStack.displayName = 'ToolStack';
