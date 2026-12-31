import type { Getter } from './types';

export const getBaseTokenColors: Getter = (palette) => {
  const { aurora, fg0, fg1, fg2, fg3, fox, fubuki, ice, kurokami, sakura, sky, sukonbu } = palette;

  return [
    {
      name: 'Comments',
      scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
      settings: { foreground: fg3, fontStyle: 'italic' },
    },
    {
      name: 'Doc comment tags',
      scope: [
        'comment.block.documentation storage.type',
        'comment.block.documentation entity.name.type',
        'keyword.other.phpdoc',
        'storage.type.class.jsdoc',
      ],
      settings: { foreground: fg2, fontStyle: 'italic' },
    },
    {
      name: 'Variables',
      scope: ['variable', 'variable.other.readwrite', 'meta.definition.variable.name', 'support.variable'],
      settings: { foreground: fg0 },
    },
    {
      name: 'Parameters',
      scope: ['variable.parameter', 'meta.parameter', 'entity.name.variable.parameter'],
      settings: { foreground: fg1, fontStyle: 'italic' },
    },
    {
      name: 'Constants',
      scope: ['variable.other.constant', 'variable.other.enummember', 'constant.other', 'entity.name.constant'],
      settings: { foreground: fox },
    },
    {
      name: 'Language variables',
      scope: ['variable.language'],
      settings: { foreground: aurora, fontStyle: 'italic' },
    },
    {
      name: 'Keywords',
      scope: [
        'keyword',
        'storage.type',
        'storage.modifier',
        'keyword.operator.new',
        'keyword.operator.expression',
        'keyword.operator.wordlike',
      ],
      settings: { foreground: fubuki },
    },
    {
      name: 'Module keywords',
      scope: ['keyword.control.import', 'keyword.control.export', 'keyword.control.from', 'keyword.control.default'],
      settings: { foreground: fubuki, fontStyle: 'italic' },
    },
    {
      name: 'Operators',
      scope: ['keyword.operator', 'punctuation.separator.key-value', 'storage.type.function.arrow'],
      settings: { foreground: ice },
    },
    {
      name: 'Punctuation',
      scope: ['punctuation', 'meta.brace'],
      settings: { foreground: fg2 },
    },
    {
      name: 'Functions',
      scope: ['entity.name.function', 'support.function', 'variable.function'],
      settings: { foreground: sky },
    },
    {
      name: 'Types',
      scope: [
        'entity.name.type',
        'entity.name.class',
        'entity.name.namespace',
        'entity.other.inherited-class',
        'support.type',
        'support.class',
        'storage.type.primitive',
      ],
      settings: { foreground: aurora },
    },
    {
      name: 'Strings',
      scope: ['string', 'punctuation.definition.string'],
      settings: { foreground: sukonbu },
    },
    {
      name: 'Escapes and interpolation',
      scope: [
        'constant.character.escape',
        'constant.other.placeholder',
        'punctuation.definition.template-expression',
        'punctuation.section.embedded',
      ],
      settings: { foreground: sakura },
    },
    {
      name: 'Regular expressions',
      scope: ['string.regexp'],
      settings: { foreground: sakura },
    },
    {
      name: 'Literals',
      scope: ['constant.numeric', 'constant.language', 'support.constant'],
      settings: { foreground: fox },
    },
    {
      name: 'Decorators and macros',
      scope: [
        'meta.decorator',
        'punctuation.decorator',
        'entity.name.function.decorator',
        'meta.annotation',
        'storage.type.annotation',
        'entity.name.function.macro',
        'entity.name.function.preprocessor',
      ],
      settings: { foreground: sakura, fontStyle: 'italic' },
    },
    {
      name: 'Properties',
      scope: [
        'variable.other.property',
        'variable.other.object.property',
        'variable.other.member',
        'meta.object-literal.key',
        'support.type.property-name',
        'support.type.vendored.property-name',
        'entity.name.field',
      ],
      settings: { foreground: ice },
    },
    {
      name: 'Invalid',
      scope: ['invalid', 'invalid.illegal'],
      settings: { foreground: kurokami },
    },
    {
      name: 'Deprecated',
      scope: ['invalid.deprecated'],
      settings: { foreground: fox, fontStyle: 'strikethrough' },
    },
  ];
};
