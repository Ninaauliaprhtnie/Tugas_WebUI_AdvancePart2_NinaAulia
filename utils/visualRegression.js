const fs = require('fs');
const path = require('path');
const pixelmatch = require('pixelmatch');
const { PNG } = require('pngjs');

async function compareScreenshot(driver, testName) {

    const screenshot = await driver.takeScreenshot();

    const baseDir = path.join(__dirname, '..', 'screenshots');

    const baselinePath = path.join(
        baseDir, 'baseline', `${testName}.png`
    );

    const actualPath = path.join(
        baseDir, 'actual', `${testName}.png`
    );

    const diffPath = path.join(
        baseDir, 'diff', `${testName}.png`
    );

    // Simpan screenshot terbaru
    fs.writeFileSync(
        actualPath,
        screenshot,
        'base64'
    );

    // Jika baseline belum tersedia, buat baseline pertama
    if (!fs.existsSync(baselinePath)) {

        fs.copyFileSync(actualPath, baselinePath);

        console.log(`Baseline dibuat: ${testName}`);

        return;
    }

    const baseline = PNG.sync.read(
        fs.readFileSync(baselinePath)
    );

    const actual = PNG.sync.read(
        fs.readFileSync(actualPath)
    );

    // Pastikan ukuran screenshot sama
    if (
        baseline.width !== actual.width ||
        baseline.height !== actual.height
    ) {
        throw new Error(
            `Ukuran screenshot berbeda pada ${testName}`
        );
    }

    const diff = new PNG({
        width: baseline.width,
        height: baseline.height
    });

    const differentPixels = pixelmatch(
        baseline.data,
        actual.data,
        diff.data,
        baseline.width,
        baseline.height,
        { threshold: 0.1 }
    );

    fs.writeFileSync(
        diffPath,
        PNG.sync.write(diff)
    );

    const totalPixels = baseline.width * baseline.height;

    const differencePercent = (
        (differentPixels / totalPixels) * 100
    ).toFixed(2);

    console.log(
        `${testName}: ${differentPixels} pixel berbeda (${differencePercent}%)`
    );

    if (differentPixels > 0) {
        throw new Error(
            `Visual regression terdeteksi pada ${testName}`
        );
    }
}

module.exports = compareScreenshot;