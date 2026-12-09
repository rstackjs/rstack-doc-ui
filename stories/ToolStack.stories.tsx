import { ToolStack, ToolStackGrid } from '@rstackjs/doc-ui/tool-stack';
import './index.scss';

export const ToolStackStory = () => (
  <>
    <h2>English</h2>
    <div style={{ margin: 20 }}>
      <div style={{ maxWidth: 1296 }}>
        <ToolStack lang="en" current="rsbuild" />
      </div>
    </div>
    <h2>中文</h2>
    <div style={{ margin: 20 }}>
      <div style={{ maxWidth: 1296 }}>
        <ToolStack
          lang="zh"
          current="rstest"
          style={{ '--rs-tool-stack-grid-max-width': '100%' }}
        />
      </div>
    </div>
  </>
);

export const ToolStackGridStory = () => (
  <div style={{ display: 'grid', gap: 32, margin: 20, maxWidth: 1152 }}>
    <div>
      <h2>Default</h2>
      <ToolStackGrid lang="en" current="rspack" />
    </div>
    <div>
      <h2>Rounded (--rs-tool-stack-grid-radius)</h2>
      <ToolStackGrid
        lang="en"
        current="rsbuild"
        style={{ '--rs-tool-stack-grid-radius': '12px' }}
      />
    </div>
    <div>
      <h2>Borderless (inside host rails)</h2>
      <div style={{ borderInline: '1px solid var(--rp-c-divider-light)' }}>
        <ToolStackGrid lang="zh" current="rstest" bordered={false} />
      </div>
    </div>
  </div>
);

export default {
  title: 'ToolStack',
};
