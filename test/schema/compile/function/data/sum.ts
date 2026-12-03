export const tests = [
    {
        name: 'should use the first member that succeeds',
        schema: {
            type: 'sum',
            anyOf: [
                { type: 'string', trim: true },
                { type: 'number', min: 0 },
                { type: 'boolean' }
            ]
        },
        cases: [
            { value: ' a ', ok: 'a' },
            { value: 1 },
            { value: false },
            {
                value: -1,
                notOk: {
                    left: { left: 'string', right: 'min' },
                    right: 'boolean'
                }
            },
            {
                value: [],
                notOk: {
                    left: { left: 'string', right: 'number' },
                    right: 'boolean'
                }
            }
        ]
    },
    {
        name: 'should try members in order',
        schema: {
            type: 'sum',
            anyOf: [
                { type: 'number', cast: true },
                { type: 'string', upperCase: true }
            ]
        },
        cases: [
            { value: '12', ok: 12 },
            { value: 'abc', ok: 'ABC' }
        ]
    },
    {
        name: 'should apply builtins before members',
        schema: {
            type: 'sum',
            default: 0,
            anyOf: [{ type: 'string' }, { type: 'number' }]
        },
        cases: [{ ok: 0 }, { value: 'a' }]
    },
    {
        name: 'should apply the preconditions key after members',
        schema: {
            type: 'sum',
            preconditions: [['stringify', []]],
            anyOf: [{ type: 'string' }, { type: 'number' }]
        },
        cases: [
            { value: 1, ok: '1' },
            { value: 'a', ok: '"a"' }
        ]
    },
    {
        name: 'should support optional',
        schema: {
            type: 'object',
            properties: {
                v: {
                    type: 'sum',
                    optional: true,
                    anyOf: [{ type: 'string' }, { type: 'number' }]
                }
            }
        },
        cases: [{ value: {}, ok: {} }, { value: { v: 1 } }]
    },
    {
        name: 'should support complex members',
        schema: {
            type: 'sum',
            anyOf: [
                {
                    type: 'object',
                    properties: { name: { type: 'string' } }
                },
                { type: 'array', items: { type: 'number' } }
            ]
        },
        cases: [
            { value: { name: 'x', extra: 1 }, ok: { name: 'x' } },
            { value: [1, 2] },
            { value: ['a'], notOk: { left: 'object', right: { 0: 'number' } } }
        ]
    },
    {
        name: 'should work in additionalProperties',
        schema: {
            type: 'object',
            additionalProperties: {
                type: 'sum',
                anyOf: [{ type: 'string' }, { type: 'number' }]
            }
        },
        cases: [
            { value: { a: 'a', b: 1 } },
            {
                value: { a: 'a', b: true },
                notOk: { b: { left: 'string', right: 'number' } }
            }
        ]
    },
    {
        name: 'should skip readOnly members',
        schema: {
            type: 'sum',
            anyOf: [{ type: 'string', readOnly: true }, { type: 'number' }]
        },
        cases: [{ value: 1 }, { value: 'a', notOk: 'number' }]
    },
    {
        name: 'should accept anything with empty anyOf',
        schema: { type: 'sum', anyOf: [] },
        cases: [{ value: 'a' }, { value: 1 }]
    }
];
