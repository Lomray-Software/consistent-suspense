import { describe, expect, it } from 'vitest';
import packedArchive from '../../scripts/helpers/packed-archive.mjs';

const pack = { filename: 'lomray-consistent-suspense-1.0.0.tgz', files: [{ path: 'index.js' }] };

describe('packedArchive', () => {
  it('should read npm 11 array output', () => {
    expect(packedArchive(JSON.stringify([pack]))).to.deep.equal(pack);
  });

  it('should read npm 12 object output', () => {
    expect(packedArchive(JSON.stringify({ '@lomray/consistent-suspense': pack }))).to.deep.equal(
      pack,
    );
  });

  it('should reject empty, multiple and malformed archives', () => {
    for (const output of [
      [],
      [pack, pack],
      { a: pack, b: pack },
      [{ ...pack, filename: '' }],
      [{ filename: pack.filename }],
      null,
    ]) {
      expect(() => {
        packedArchive(JSON.stringify(output));
      }).to.throw('Expected one packed archive');
    }
  });
});
