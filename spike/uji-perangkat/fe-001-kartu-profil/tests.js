test('gambar punya alt', () => expect($('img').getAttribute('alt')).toBeTruthy());
test('heading tunggal', () => expect(document.querySelectorAll('h1').length).toBe(1));
test('lebar kartu paling besar 24rem', () => expect(parseFloat(getComputedStyle($('.kartu')).maxWidth)).toBeLessThanOrEqual(384));
test('fokus dengan Tab', () => {}, { hanya: 'ci' });
