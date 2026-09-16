const NAME_DIRECTIVE = /^--\s*name:\s*([A-Za-z_]\w*)\s*$/;

const cleanUp = (lines) => lines.join('\n').trim().replace(/;$/, '');

export const parseStatements = (source) => {
  const statements = {};
  let name = null;
  let lines = [];

  const flush = () => {
    if (name) statements[name] = cleanUp(lines);
    lines = [];
  };

  for (const line of String(source).split('\n')) {
    const directive = NAME_DIRECTIVE.exec(line.trim());
    if (directive) {
      flush();
      [, name] = directive;
    } else if (name) {
      lines.push(line);
    }
  }
  flush();

  return statements;
};

export const statementsOf = (source) => {
  const statements = parseStatements(source);

  return new Proxy(statements, {
    get(target, key) {
      if (typeof key === 'string' && !(key in target)) {
        throw new Error(`Unknown SQL statement "${key}". Declared: ${Object.keys(target).join(', ')}`);
      }
      return target[key];
    },
  });
};
