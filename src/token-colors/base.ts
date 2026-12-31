import type { TokenColorsGetter } from './types.ts';

export const getBaseTokenColors: TokenColorsGetter = (palette) => {
  const { fg0, fg1, fg2, fg3, red, syntax, yellow } = palette;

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
      ],
      settings: { foreground: fg2, fontStyle: 'italic' },
    },
    {
      name: 'Variables',
      scope: ['variable', 'support.variable'],
      settings: { foreground: fg0 },
    },
    {
      name: 'Parameters',
      scope: ['variable.parameter', 'entity.name.variable.parameter'],
      settings: { foreground: fg1, fontStyle: 'italic' },
    },
    {
      name: 'Constants',
      scope: ['variable.other.enummember', 'constant.other', 'entity.name.constant'],
      settings: { foreground: syntax.constant },
    },
    {
      name: 'Language variables',
      scope: ['variable.language'],
      settings: { foreground: syntax.type, fontStyle: 'italic' },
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
        'keyword.operator.logical.python',
      ],
      settings: { foreground: syntax.keyword },
    },
    {
      name: 'Module keywords',
      scope: ['keyword.control.import', 'keyword.control.export', 'keyword.control.from', 'keyword.control.default'],
      settings: { foreground: syntax.keyword, fontStyle: 'italic' },
    },
    {
      name: 'Operators',
      scope: ['keyword.operator', 'punctuation.separator.key-value', 'storage.type.function.arrow'],
      settings: { foreground: syntax.property },
    },
    {
      name: 'Punctuation',
      scope: ['punctuation', 'meta.brace'],
      settings: { foreground: fg2 },
    },
    {
      name: 'Functions',
      scope: ['entity.name.function', 'support.function', 'variable.function'],
      settings: { foreground: syntax.function },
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
      settings: { foreground: syntax.type },
    },
    {
      name: 'Strings',
      scope: ['string', 'punctuation.definition.string'],
      settings: { foreground: syntax.string },
    },
    {
      name: 'Escapes, interpolation and regex',
      scope: [
        'constant.character.escape',
        'constant.other.placeholder',
        'punctuation.definition.template-expression',
        'punctuation.section.embedded',
        'string.regexp',
      ],
      settings: { foreground: syntax.special },
    },
    {
      name: 'Literals',
      scope: ['constant.numeric', 'constant.language', 'support.constant'],
      settings: { foreground: syntax.constant },
    },
    {
      name: 'Decorators and macros',
      scope: [
        'punctuation.decorator',
        'entity.name.function.decorator',
        'meta.annotation',
        'storage.type.annotation',
        'entity.name.function.macro',
        'entity.name.function.preprocessor',
      ],
      settings: { foreground: syntax.special, fontStyle: 'italic' },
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
      settings: { foreground: syntax.property },
    },
    {
      name: 'Config file keys',
      scope: ['support.type.property-name.json', 'support.type.property-name.toml', 'keyword.key.toml'],
      settings: { foreground: syntax.keyword },
    },
    {
      name: 'Invalid',
      scope: ['invalid'],
      settings: { foreground: red },
    },
    {
      name: 'Deprecated',
      scope: ['invalid.deprecated'],
      settings: { foreground: yellow, fontStyle: 'strikethrough' },
    },
  ];
};
