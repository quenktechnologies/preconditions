export const tests = {
    'should parse sum schema': {
        type: 'sum',
        anyOf: [
            { type: 'string', trim: true, minLength: 1 },
            { type: 'number', min: 0 },
            { type: 'boolean' }
        ]
    },
    'should support builtins': {
        type: 'sum',
        default: 'none',
        anyOf: [{ type: 'string' }, { type: 'number' }]
    },
    'should support the preconditions key': {
        type: 'sum',
        preconditions: [['custom.one', [1]]],
        anyOf: [
            { type: 'string', preconditions: [['custom.two', [2]]] },
            { type: 'number' }
        ]
    },
    'should support optional': {
        type: 'sum',
        optional: true,
        anyOf: [{ type: 'string' }, { type: 'number' }]
    },
    'should support complex members': {
        type: 'sum',
        anyOf: [
            {
                type: 'object',
                properties: { name: { type: 'string' } }
            },
            { type: 'array', items: { type: 'number' } },
            {
                type: 'sum',
                anyOf: [{ type: 'string' }, { type: 'boolean' }]
            }
        ]
    },
    'should skip readOnly members': {
        type: 'sum',
        anyOf: [{ type: 'string', readOnly: true }, { type: 'number' }]
    },
    'should work in additionalProperties': {
        type: 'object',
        additionalProperties: {
            type: 'sum',
            anyOf: [{ type: 'string' }, { type: 'number' }]
        }
    },
    'should work in items': {
        type: 'array',
        items: {
            type: 'sum',
            anyOf: [{ type: 'string' }, { type: 'number' }]
        }
    },
    'should work with empty anyOf': {
        type: 'sum',
        anyOf: []
    }
};
