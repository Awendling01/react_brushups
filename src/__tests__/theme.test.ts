import { describe, it, expect } from 'vitest';
import { buttonStyles, layoutStyles, formStyles, taskStyles } from '../styles/theme';
import { COLORS } from '../constants';

describe('Theme Styles', () => {
  describe('buttonStyles', () => {
    it('has proper base button styles', () => {
      expect(buttonStyles.base).toMatchObject({
        border: 'none',
        borderRadius: 4,
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 500,
        transition: 'all 0.2s ease',
      });
    });

    it('has primary button styles', () => {
      expect(buttonStyles.primary).toMatchObject({
        backgroundColor: COLORS.PRIMARY,
        color: 'white',
        padding: '6px 12px',
      });
    });

    it('has disabled button styles', () => {
      expect(buttonStyles.disabled).toMatchObject({
        backgroundColor: COLORS.DISABLED_BG,
        color: COLORS.DISABLED_TEXT,
        cursor: 'not-allowed',
      });
    });

    it('has danger button styles', () => {
      expect(buttonStyles.danger).toMatchObject({
        backgroundColor: COLORS.ERROR,
        color: 'white',
        padding: '6px 10px',
      });
    });

    it('has success button styles', () => {
      expect(buttonStyles.success).toMatchObject({
        backgroundColor: COLORS.SUCCESS,
        color: 'white',
        padding: '6px 10px',
      });
    });
  });

  describe('layoutStyles', () => {
    it('has proper centered main layout', () => {
      expect(layoutStyles.centeredMain).toMatchObject({
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: COLORS.BACKGROUND,
        padding: 16,
      });
    });

    it('has proper card styles', () => {
      expect(layoutStyles.card).toMatchObject({
        width: "100%",
        maxWidth: 720,
        padding: 24,
        backgroundColor: COLORS.CARD_BG,
        borderRadius: 12,
      });
    });

    it('has flexRow styles', () => {
      expect(layoutStyles.flexRow).toMatchObject({
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      });
    });
  });

  describe('formStyles', () => {
    it('has input styles', () => {
      expect(formStyles.input).toMatchObject({
        padding: 10,
        borderRadius: 4,
        border: '1px solid #ddd',
        fontSize: '14px',
      });
    });

    it('has select styles', () => {
      expect(formStyles.select).toMatchObject({
        padding: 8,
        borderRadius: 4,
        border: '1px solid #ddd',
        fontSize: '14px',
      });
    });
  });

  describe('taskStyles', () => {
    it('has task item styles', () => {
      expect(taskStyles.item).toMatchObject({
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 8px",
        borderBottom: "1px solid #eee",
      });
    });

    it('has deleted item styles', () => {
      expect(taskStyles.deletedItem).toMatchObject({
        opacity: 0.6,
        backgroundColor: COLORS.DELETED_BG,
      });
    });

    it('has strikethrough styles', () => {
      expect(taskStyles.strikethrough).toMatchObject({
        textDecoration: "line-through",
      });
    });
  });
});