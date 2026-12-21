const assert = require('node:assert/strict');
const { waitFor, withLogseq } = require('./cdp.cjs');

const pluginFrame = 'document.querySelector(\'iframe[src*="logseq-plugin-charspacing/dist/index.html"]\')';
const samplePage = 'Char Spacing DB Test';

async function verify(debugLog) {
  assert.ok(debugLog, 'Usage: node tests/verify.cjs <session DebugLog>');
  await withLogseq(debugLog, async evaluate => {
    async function checkSpacing() {
      await waitFor(() => evaluate(`Boolean(${pluginFrame}?.contentWindow?.logseq?.Editor?.getPage)`), 'Char Spacing API');
      const page = await waitFor(() => evaluate(`(async () => {
        const sdk = ${pluginFrame}.contentWindow.logseq;
        try {
          return await sdk.Editor.getPage(${JSON.stringify(samplePage)});
        } catch (error) {
          if (error?.cause?.message === 'db-worker has not been initialized') return null;
          throw new Error(error?.message ?? String(error));
        }
      })()`), 'the sample page in the imported tests/fixtures/Demo.zip graph');
      const blocks = await evaluate(`(async () => {
        const sdk = ${pluginFrame}.contentWindow.logseq;
        const uuid = ${JSON.stringify(page.uuid)};
        const blocks = await sdk.Editor.getPageBlocksTree(uuid);
        await sdk.App.pushState('page', { name: uuid });
        return blocks.map(block => block.content);
      })()`);
      assert.ok(blocks.includes('编辑ABC'), 'The stored block must contain 编辑ABC');
      await waitFor(() => evaluate(`(() => {
        const rendered = [...document.querySelectorAll('.block-content.inline')].map(block => block.innerText);
        return rendered.includes('编辑 ABC') && rendered.includes('中文 code ABC');
      })()`), 'spacing in mixed text and around inline code');
    }

    async function click(selector, description) {
      await waitFor(() => evaluate(`(() => {
        const control = ${selector};
        if (!control) return false;
        control.click();
        return true;
      })()`), description);
    }

    await checkSpacing();
    const previousFrame = await evaluate(`(${pluginFrame}).src`);
    await evaluate(`(${pluginFrame}).dataset.charspacingVerify = 'before-reload'`);
    await click("document.querySelector('.toolbar-dots-btn')", 'the toolbar menu');
    await click(`[...document.querySelectorAll('[role="menuitem"]')].find(item =>
      ['插件', 'Plugins'].includes(item.textContent.trim()))`, 'the Plugins menu item');
    await click(`[...document.querySelectorAll('button, a, [role="button"]')].find(button =>
      button.getClientRects().length && ['重载', 'Reload'].includes(button.textContent.trim()))`, 'the plugin reload button');
    await waitFor(() => evaluate(`(() => {
      const frame = ${pluginFrame};
      return frame?.src === ${JSON.stringify(previousFrame)} && !frame.dataset.charspacingVerify;
    })()`), 'the replacement Char Spacing iframe');
    await checkSpacing();
  });
  console.log('Char Spacing passed before and after plugin reload.');
}

verify(process.argv[2]).catch(error => {
  console.error(error);
  process.exitCode = 1;
});
