import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidCpf, formatCpf, generateCpf, cpfCheckDigits,
  isValidCnpj, formatCnpj, generateCnpj, cleanCnpj, cnpjCheckDigits,
  isValidCep, formatCep,
} from '../src/index.js';

// tiny seeded rng so generator tests are repeatable
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

test('cpf: accepts known valid numbers, with and without punctuation', () => {
  assert.equal(isValidCpf('529.982.247-25'), true);
  assert.equal(isValidCpf('52998224725'), true);
});

test('cpf: rejects wrong check digit, wrong length, repeated digits, junk', () => {
  assert.equal(isValidCpf('529.982.247-24'), false);
  assert.equal(isValidCpf('529.982.247'), false);
  assert.equal(isValidCpf('111.111.111-11'), false);
  assert.equal(isValidCpf('000.000.000-00'), false);
  assert.equal(isValidCpf('529.982.247-2a'), false);
  assert.equal(isValidCpf(52998224725), false);
  assert.equal(isValidCpf(null), false);
});

test('cpf: format and check digits', () => {
  assert.equal(formatCpf('52998224725'), '529.982.247-25');
  assert.equal(cpfCheckDigits('529982247'), '25');
  assert.throws(() => formatCpf('123'), TypeError);
  assert.throws(() => cpfCheckDigits('12'), TypeError);
});

test('cpf: generated numbers are valid', () => {
  const rnd = seeded(7);
  for (let i = 0; i < 200; i++) assert.equal(isValidCpf(generateCpf({ random: rnd })), true);
  assert.match(generateCpf({ formatted: true }), /^\d{3}\.\d{3}\.\d{3}-\d{2}$/);
});

test('cnpj: classic numeric numbers still work', () => {
  assert.equal(isValidCnpj('11.222.333/0001-81'), true);
  assert.equal(isValidCnpj('11222333000181'), true);
  assert.equal(isValidCnpj('11.222.333/0001-80'), false);
});

test('cnpj: alphanumeric example from the official documentation', () => {
  assert.equal(isValidCnpj('12.ABC.345/01DE-35'), true);
  assert.equal(isValidCnpj('12ABC34501DE35'), true);
  assert.equal(isValidCnpj('12abc34501de35'), true); // lowercase is normalised
  assert.equal(isValidCnpj('12.ABC.345/01DE-36'), false);
  assert.equal(cnpjCheckDigits('12ABC34501DE'), '35');
});

test('cnpj: rejects repeated chars, letters in the check digits, bad length, junk', () => {
  assert.equal(isValidCnpj('00.000.000/0000-00'), false);
  assert.equal(isValidCnpj('AA.AAA.AAA/AAAA-AA'), false);
  assert.equal(isValidCnpj('12.ABC.345/01DE-3A'), false);
  assert.equal(isValidCnpj('12.ABC.345/01D'), false);
  assert.equal(isValidCnpj('12.ABC.345/01DE-35!'), false);
  assert.equal(isValidCnpj(undefined), false);
});

test('cnpj: format, clean, and error cases', () => {
  assert.equal(formatCnpj('12ABC34501DE35'), '12.ABC.345/01DE-35');
  assert.equal(cleanCnpj(' 12.abc.345/01de-35 '), '12ABC34501DE35');
  assert.throws(() => formatCnpj('123'), TypeError);
  assert.throws(() => cnpjCheckDigits('abc'), TypeError);
});

test('cnpj: generator produces valid numbers in both modes', () => {
  const rnd = seeded(42);
  for (let i = 0; i < 200; i++) {
    assert.equal(isValidCnpj(generateCnpj({ random: rnd })), true);
    const numeric = generateCnpj({ alphanumeric: false, random: rnd });
    assert.match(numeric, /^\d{14}$/);
    assert.equal(isValidCnpj(numeric), true);
  }
  assert.match(generateCnpj({ formatted: true }), /^[0-9A-Z]{2}\.[0-9A-Z]{3}\.[0-9A-Z]{3}\/[0-9A-Z]{4}-\d{2}$/);
});

test('cep: shape checks and formatting', () => {
  assert.equal(isValidCep('01310-100'), true);
  assert.equal(isValidCep('01310100'), true);
  assert.equal(isValidCep('00000-000'), false);
  assert.equal(isValidCep('1310-100'), false);
  assert.equal(isValidCep('01310-10a'), false);
  assert.equal(formatCep('01310100'), '01310-100');
  assert.throws(() => formatCep('1234'), TypeError);
});
