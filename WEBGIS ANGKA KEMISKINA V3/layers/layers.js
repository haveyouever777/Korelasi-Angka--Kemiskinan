var wms_layers = [];


        var lyr_Positron_0 = new ol.layer.Tile({
            'title': 'Positron',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_AngkaKemiskinanTiapKabupatendiJawaTimur_1 = new ol.format.GeoJSON();
var features_AngkaKemiskinanTiapKabupatendiJawaTimur_1 = format_AngkaKemiskinanTiapKabupatendiJawaTimur_1.readFeatures(json_AngkaKemiskinanTiapKabupatendiJawaTimur_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AngkaKemiskinanTiapKabupatendiJawaTimur_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AngkaKemiskinanTiapKabupatendiJawaTimur_1.addFeatures(features_AngkaKemiskinanTiapKabupatendiJawaTimur_1);
var lyr_AngkaKemiskinanTiapKabupatendiJawaTimur_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AngkaKemiskinanTiapKabupatendiJawaTimur_1, 
                style: style_AngkaKemiskinanTiapKabupatendiJawaTimur_1,
                popuplayertitle: 'Angka Kemiskinan Tiap Kabupaten di Jawa Timur',
                interactive: true,
    title: 'Angka Kemiskinan Tiap Kabupaten di Jawa Timur<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_0.png" /> 4,14909 - 4,14909<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_1.png" /> 4,14909 - 4,14909<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_2.png" /> 4,14909 - 4,14944<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_3.png" /> 4,14944 - 4,14984<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_4.png" /> 4,14984 - 4,15037<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_5.png" /> 4,15037 - 4,15068<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_6.png" /> 4,15068 - 4,15105<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_7.png" /> 4,15105 - 4,15124<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_8.png" /> 4,15124 - 4,15141<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_9.png" /> 4,15141 - 4,15172<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_10.png" /> 4,15172 - 4,15198<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_11.png" /> 4,15198 - 4,15225<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_12.png" /> 4,15225 - 4,15251<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_13.png" /> 4,15251 - 4,15277<br />\
    <img src="styles/legend/AngkaKemiskinanTiapKabupatendiJawaTimur_1_14.png" /> 4,15277 - 4,15309<br />' });

lyr_Positron_0.setVisible(true);lyr_AngkaKemiskinanTiapKabupatendiJawaTimur_1.setVisible(true);
var layersList = [lyr_Positron_0,lyr_AngkaKemiskinanTiapKabupatendiJawaTimur_1];
lyr_AngkaKemiskinanTiapKabupatendiJawaTimur_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Observed': 'Observed', 'Cond': 'Cond', 'LocalR2': 'LocalR2', 'Predicted': 'Predicted', 'Intercept': 'Intercept', 'C1_TPT': 'C1_TPT', 'C2_Kemis': 'C2_Kemis', 'C3_Tam_SMA': 'C3_Tam_SMA', 'Koefisien Variabel': 'Koefisien Variabel', 'Residual': 'Residual', 'StdError': 'StdError', 'StdErr_Int': 'StdErr_Int', 'StdErrC1_T': 'StdErrC1_T', 'StdErrC2_K': 'StdErrC2_K', 'StdErrC3_T': 'StdErrC3_T', 'StdErrC4_K': 'StdErrC4_K', 'StdResid': 'StdResid', 'Source_ID': 'Source_ID', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'thit_C1': 'thit_C1', 'thit_C2': 'thit_C2', 'thit_C3': 'thit_C3', 'thit_C4': 'thit_C4', 'Kab/Kota': 'Kab/Kota', 'Terkuat': 'Terkuat', 'Crime Rate': 'Crime Rate', 'TPT (%)': 'TPT (%)', 'Kepadatan Penduduk': 'Kepadatan Penduduk', 'Masyarakat Tamat SMA': 'Masyarakat Tamat SMA', 'Angka Kemiskinan': 'Angka Kemiskinan', 'Narasi': 'Narasi', 'Gambar': 'Gambar', });
lyr_AngkaKemiskinanTiapKabupatendiJawaTimur_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'Observed': 'TextEdit', 'Cond': 'TextEdit', 'LocalR2': 'TextEdit', 'Predicted': 'TextEdit', 'Intercept': 'TextEdit', 'C1_TPT': 'TextEdit', 'C2_Kemis': 'TextEdit', 'C3_Tam_SMA': 'TextEdit', 'Koefisien Variabel': 'TextEdit', 'Residual': 'TextEdit', 'StdError': 'TextEdit', 'StdErr_Int': 'TextEdit', 'StdErrC1_T': 'TextEdit', 'StdErrC2_K': 'TextEdit', 'StdErrC3_T': 'TextEdit', 'StdErrC4_K': 'TextEdit', 'StdResid': 'TextEdit', 'Source_ID': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'thit_C1': 'TextEdit', 'thit_C2': 'TextEdit', 'thit_C3': 'TextEdit', 'thit_C4': 'TextEdit', 'Kab/Kota': 'TextEdit', 'Terkuat': 'TextEdit', 'Crime Rate': 'TextEdit', 'TPT (%)': 'TextEdit', 'Kepadatan Penduduk': 'TextEdit', 'Masyarakat Tamat SMA': 'TextEdit', 'Angka Kemiskinan': 'TextEdit', 'Narasi': 'TextEdit', 'Gambar': 'ExternalResource', });
lyr_AngkaKemiskinanTiapKabupatendiJawaTimur_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'Observed': 'hidden field', 'Cond': 'hidden field', 'LocalR2': 'hidden field', 'Predicted': 'hidden field', 'Intercept': 'hidden field', 'C1_TPT': 'hidden field', 'C2_Kemis': 'hidden field', 'C3_Tam_SMA': 'hidden field', 'Koefisien Variabel': 'inline label - always visible', 'Residual': 'hidden field', 'StdError': 'hidden field', 'StdErr_Int': 'hidden field', 'StdErrC1_T': 'hidden field', 'StdErrC2_K': 'hidden field', 'StdErrC3_T': 'hidden field', 'StdErrC4_K': 'hidden field', 'StdResid': 'hidden field', 'Source_ID': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'thit_C1': 'hidden field', 'thit_C2': 'hidden field', 'thit_C3': 'hidden field', 'thit_C4': 'hidden field', 'Kab/Kota': 'inline label - visible with data', 'Terkuat': 'hidden field', 'Crime Rate': 'hidden field', 'TPT (%)': 'hidden field', 'Kepadatan Penduduk': 'hidden field', 'Masyarakat Tamat SMA': 'hidden field', 'Angka Kemiskinan': 'inline label - always visible', 'Narasi': 'header label - always visible', 'Gambar': 'header label - always visible', });
lyr_AngkaKemiskinanTiapKabupatendiJawaTimur_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});