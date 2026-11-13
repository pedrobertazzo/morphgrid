import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { DefaultRowHeader, DefaultSectionHeader, type RowHeaderProps, type SectionHeaderProps } from '../src';

const labels = {
  type: 'Show this row as', fewer: 'Fewer slots', more: 'More slots', remove: 'Remove row', drop: 'Drop', add: 'Add…', moveUp: 'Move up', moveDown: 'Move down',
  drag: 'Drag', addRow: 'Add row', insertRow: 'Add a row above', slots: 'Slots in this row', addSection: 'Add section', removeSection: 'Remove section',
  sectionTitle: 'Section title', newSection: 'New section', suggested: 'Best fit',
};
const handle = { onPointerDown: () => {}, onKeyDown: () => {}, 'aria-label': 'drag', 'data-mg-handle': 'row:a', tabIndex: 0 };
const row = (over: Partial<RowHeaderProps> = {}): RowHeaderProps => ({
  row: { id: 'a', view: 'bars', slots: 2 }, index: 0, filled: 1, views: ['bars', 'line'], labelOf: (v) => v, maxSlots: 4, editable: true, labels,
  setView: () => {}, setSlots: () => {}, remove: () => {}, section: null, canMoveUp: false, canMoveDown: true, moveBy: () => {}, insertRow: () => {}, handle, lifted: false, ...over,
});

describe('row tools', () => {
  it('gives every control a name and a tooltip, and sets the destructive one apart', () => {
    const html = renderToStaticMarkup(<DefaultRowHeader {...row()} />);
    for (const name of ['Fewer slots', 'More slots', 'Add a row above', 'Move up', 'Move down', 'Remove row']) {
      expect(html).toContain(`aria-label="${name}"`);
      expect(html).toContain(`title="${name}"`);
    }
    expect(html).toMatch(/class="mg-ico mg-danger"[^>]*aria-label="Remove row"/);
    expect(html).toContain('<output');
  });
  it('shows no tools when the board is not being edited', () => {
    const html = renderToStaticMarkup(<DefaultRowHeader {...row({ editable: false })} />);
    expect(html).not.toContain('mg-rowtools');
    expect(html).toContain('1 of 2');
  });
  it('lets a section be renamed, moved, given a row, and removed', () => {
    const p: SectionHeaderProps = { section: { id: 's', title: 'Top', rows: [] }, index: 0, count: 2, filled: 0, slots: 0, editable: true, labels, rename: () => {}, remove: () => {}, canMoveUp: false, canMoveDown: true, moveBy: () => {}, addRow: () => {}, handle, lifted: false };
    const html = renderToStaticMarkup(<DefaultSectionHeader {...p} />);
    expect(html).toContain('placeholder="Section title"');
    expect(html).toContain('+ Add row');
    expect(html).toContain('aria-label="Remove section"');
  });
});
