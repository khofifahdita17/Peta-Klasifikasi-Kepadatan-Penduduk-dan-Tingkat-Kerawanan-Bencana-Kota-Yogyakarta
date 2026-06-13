var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_BingMap_2 = new ol.layer.Tile({
            'title': 'Bing Map',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://ecn.dynamic.t0.tiles.virtualearth.net/comp/CompositionHandler/{q}?mkt=en-us&it=G,VE,BX,L,LA&shading=hill'
            })
        });
var format_PotensiBencana_3 = new ol.format.GeoJSON();
var features_PotensiBencana_3 = format_PotensiBencana_3.readFeatures(json_PotensiBencana_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotensiBencana_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotensiBencana_3.addFeatures(features_PotensiBencana_3);
var lyr_PotensiBencana_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotensiBencana_3, 
                style: style_PotensiBencana_3,
                popuplayertitle: 'Potensi Bencana',
                interactive: true,
    title: 'Potensi Bencana<br />\
    <img src="styles/legend/PotensiBencana_3_0.png" /> Sangat Rendah (< 1 Indeks)<br />\
    <img src="styles/legend/PotensiBencana_3_1.png" /> Rendah (1 - 3 Indeks)<br />\
    <img src="styles/legend/PotensiBencana_3_2.png" /> Sedang (3 - 6 Indeks)<br />\
    <img src="styles/legend/PotensiBencana_3_3.png" /> Tinggi (6 - 9 Indeks)<br />\
    <img src="styles/legend/PotensiBencana_3_4.png" /> Sangat Tinggi(> 9 Indeks)<br />' });
var format_KepadatanPenduduk_4 = new ol.format.GeoJSON();
var features_KepadatanPenduduk_4 = format_KepadatanPenduduk_4.readFeatures(json_KepadatanPenduduk_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KepadatanPenduduk_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KepadatanPenduduk_4.addFeatures(features_KepadatanPenduduk_4);
var lyr_KepadatanPenduduk_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KepadatanPenduduk_4, 
                style: style_KepadatanPenduduk_4,
                popuplayertitle: 'Kepadatan Penduduk',
                interactive: true,
    title: 'Kepadatan Penduduk<br />\
    <img src="styles/legend/KepadatanPenduduk_4_0.png" /> Sangat Rendah 8 - 9 per Km2)<br />\
    <img src="styles/legend/KepadatanPenduduk_4_1.png" /> Rendah (9 - 12 per Km2)<br />\
    <img src="styles/legend/KepadatanPenduduk_4_2.png" /> Sedang (12 - 13 per Km2)<br />\
    <img src="styles/legend/KepadatanPenduduk_4_3.png" /> Tinggi (13 - 14 per Km2)<br />\
    <img src="styles/legend/KepadatanPenduduk_4_4.png" /> Sangat Tinggi (14 - 18 per Km2)<br />' });
var format_BatasKecamatan_5 = new ol.format.GeoJSON();
var features_BatasKecamatan_5 = format_BatasKecamatan_5.readFeatures(json_BatasKecamatan_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatan_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatan_5.addFeatures(features_BatasKecamatan_5);
var lyr_BatasKecamatan_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatan_5, 
                style: style_BatasKecamatan_5,
                popuplayertitle: 'Batas Kecamatan',
                interactive: true,
                title: '<img src="styles/legend/BatasKecamatan_5.png" /> Batas Kecamatan'
            });
var format_Kecamatan_6 = new ol.format.GeoJSON();
var features_Kecamatan_6 = format_Kecamatan_6.readFeatures(json_Kecamatan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kecamatan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kecamatan_6.addFeatures(features_Kecamatan_6);
var lyr_Kecamatan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kecamatan_6, 
                style: style_Kecamatan_6,
                popuplayertitle: 'Kecamatan',
                interactive: true,
                title: '<img src="styles/legend/Kecamatan_6.png" /> Kecamatan'
            });

lyr_OSMStandard_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(false);lyr_BingMap_2.setVisible(false);lyr_PotensiBencana_3.setVisible(true);lyr_KepadatanPenduduk_4.setVisible(true);lyr_BatasKecamatan_5.setVisible(true);lyr_Kecamatan_6.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GoogleHybrid_1,lyr_BingMap_2,lyr_PotensiBencana_3,lyr_KepadatanPenduduk_4,lyr_BatasKecamatan_5,lyr_Kecamatan_6];
lyr_PotensiBencana_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'TIPADM': 'TIPADM', 'WADMKC': 'Kecamatan', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'LUAS': 'LUAS', 'Field': 'Field', 'Data Kota Yogyakarta — Sheet1_No': 'Data Kota Yogyakarta — Sheet1_No', 'Data Kota Yogyakarta — Sheet1_Luas (ha)': 'Luas (ha)', 'Data Kota Yogyakarta — Sheet1_Penduduk (ribu)': 'Data Kota Yogyakarta — Sheet1_Penduduk (ribu)', 'Data Kota Yogyakarta — Sheet1_Kepadatan Penduduk (per km2)': 'Data Kota Yogyakarta — Sheet1_Kepadatan Penduduk (per km2)', 'Data Kota Yogyakarta — Sheet1_Banjir': 'Banjir', 'Data Kota Yogyakarta — Sheet1_Cuaca Ekstrem': 'Cuaca Ekstrem', 'Data Kota Yogyakarta — Sheet1_Erupsi Gunung Api': 'Data Kota Yogyakarta — Sheet1_Erupsi Gunung Api', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang / Abrasi': 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang / Abrasi', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang Dan Abrasi': 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang Dan Abrasi', 'Data Kota Yogyakarta — Sheet1_Gempabumi': 'Gempa Bumi', 'Data Kota Yogyakarta — Sheet1_Kebakaran Hutan Dan Lahan': 'Kebakaran Hutan dan Lahan', 'Data Kota Yogyakarta — Sheet1_Kekeringan': 'Kekeringan', 'Data Kota Yogyakarta — Sheet1_Tanah Longsor': 'Tanah Longsor', 'Data Kota Yogyakarta — Sheet1_Tingkat Kerawanan Bencana': 'Indeks Potensi Bencana', 'Data Kota Yogyakarta — Sheet1_Kategori Kepadatan Penduduk': 'Data Kota Yogyakarta — Sheet1_Kategori Kepadatan Penduduk', 'Data Kota Yogyakarta — Sheet1_Kategori Bencana': 'Tingkat Kerwawanan Bencana', });
lyr_KepadatanPenduduk_4.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'TIPADM': 'TIPADM', 'WADMKC': 'Kecamatan', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'LUAS': 'LUAS', 'Field': 'Field', 'Data Kota Yogyakarta — Sheet1_No': 'Data Kota Yogyakarta — Sheet1_No', 'Data Kota Yogyakarta — Sheet1_Luas (ha)': 'Luas (ha)', 'Data Kota Yogyakarta — Sheet1_Penduduk (ribu)': 'Jumlah Penduduk (ribu)', 'Data Kota Yogyakarta — Sheet1_Kepadatan Penduduk (per km2)': 'Kepadatan Penduduk ( per Km2)', 'Data Kota Yogyakarta — Sheet1_Banjir': 'Data Kota Yogyakarta — Sheet1_Banjir', 'Data Kota Yogyakarta — Sheet1_Cuaca Ekstrem': 'Data Kota Yogyakarta — Sheet1_Cuaca Ekstrem', 'Data Kota Yogyakarta — Sheet1_Erupsi Gunung Api': 'Data Kota Yogyakarta — Sheet1_Erupsi Gunung Api', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang / Abrasi': 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang / Abrasi', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang Dan Abrasi': 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang Dan Abrasi', 'Data Kota Yogyakarta — Sheet1_Gempabumi': 'Data Kota Yogyakarta — Sheet1_Gempabumi', 'Data Kota Yogyakarta — Sheet1_Kebakaran Hutan Dan Lahan': 'Data Kota Yogyakarta — Sheet1_Kebakaran Hutan Dan Lahan', 'Data Kota Yogyakarta — Sheet1_Kekeringan': 'Data Kota Yogyakarta — Sheet1_Kekeringan', 'Data Kota Yogyakarta — Sheet1_Tanah Longsor': 'Data Kota Yogyakarta — Sheet1_Tanah Longsor', 'Data Kota Yogyakarta — Sheet1_Tingkat Kerawanan Bencana': 'Data Kota Yogyakarta — Sheet1_Tingkat Kerawanan Bencana', 'Data Kota Yogyakarta — Sheet1_Kategori Kepadatan Penduduk': 'Tingkat Kepadatan Penduduk', 'Data Kota Yogyakarta — Sheet1_Kategori Bencana': 'Data Kota Yogyakarta — Sheet1_Kategori Bencana', });
lyr_BatasKecamatan_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'LUAS': 'LUAS', 'Field': 'Field', 'Data Kota Yogyakarta — Sheet1_No': 'Data Kota Yogyakarta — Sheet1_No', 'Data Kota Yogyakarta — Sheet1_Luas (ha)': 'Data Kota Yogyakarta — Sheet1_Luas (ha)', 'Data Kota Yogyakarta — Sheet1_Penduduk (ribu)': 'Data Kota Yogyakarta — Sheet1_Penduduk (ribu)', 'Data Kota Yogyakarta — Sheet1_Kepadatan Penduduk (per km2)': 'Data Kota Yogyakarta — Sheet1_Kepadatan Penduduk (per km2)', 'Data Kota Yogyakarta — Sheet1_Banjir': 'Data Kota Yogyakarta — Sheet1_Banjir', 'Data Kota Yogyakarta — Sheet1_Cuaca Ekstrem': 'Data Kota Yogyakarta — Sheet1_Cuaca Ekstrem', 'Data Kota Yogyakarta — Sheet1_Erupsi Gunung Api': 'Data Kota Yogyakarta — Sheet1_Erupsi Gunung Api', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang / Abrasi': 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang / Abrasi', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang Dan Abrasi': 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang Dan Abrasi', 'Data Kota Yogyakarta — Sheet1_Gempabumi': 'Data Kota Yogyakarta — Sheet1_Gempabumi', 'Data Kota Yogyakarta — Sheet1_Kebakaran Hutan Dan Lahan': 'Data Kota Yogyakarta — Sheet1_Kebakaran Hutan Dan Lahan', 'Data Kota Yogyakarta — Sheet1_Kekeringan': 'Data Kota Yogyakarta — Sheet1_Kekeringan', 'Data Kota Yogyakarta — Sheet1_Tanah Longsor': 'Data Kota Yogyakarta — Sheet1_Tanah Longsor', 'Data Kota Yogyakarta — Sheet1_Tingkat Kerawanan Bencana': 'Data Kota Yogyakarta — Sheet1_Tingkat Kerawanan Bencana', 'Data Kota Yogyakarta — Sheet1_Kategori Kepadatan Penduduk': 'Data Kota Yogyakarta — Sheet1_Kategori Kepadatan Penduduk', 'Data Kota Yogyakarta — Sheet1_Kategori Bencana': 'Data Kota Yogyakarta — Sheet1_Kategori Bencana', });
lyr_Kecamatan_6.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'TIPADM': 'TIPADM', 'WADMKC': 'Kecamatan', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'LUAS': 'LUAS', 'Field': 'Field', 'Data Kota Yogyakarta — Sheet1_No': 'Data Kota Yogyakarta — Sheet1_No', 'Data Kota Yogyakarta — Sheet1_Luas (ha)': 'Data Kota Yogyakarta — Sheet1_Luas (ha)', 'Data Kota Yogyakarta — Sheet1_Penduduk (ribu)': 'Data Kota Yogyakarta — Sheet1_Penduduk (ribu)', 'Data Kota Yogyakarta — Sheet1_Kepadatan Penduduk (per km2)': 'Kepadatan Penduduk', 'Data Kota Yogyakarta — Sheet1_Banjir': 'Data Kota Yogyakarta — Sheet1_Banjir', 'Data Kota Yogyakarta — Sheet1_Cuaca Ekstrem': 'Data Kota Yogyakarta — Sheet1_Cuaca Ekstrem', 'Data Kota Yogyakarta — Sheet1_Erupsi Gunung Api': 'Data Kota Yogyakarta — Sheet1_Erupsi Gunung Api', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang / Abrasi': 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang / Abrasi', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang Dan Abrasi': 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang Dan Abrasi', 'Data Kota Yogyakarta — Sheet1_Gempabumi': 'Data Kota Yogyakarta — Sheet1_Gempabumi', 'Data Kota Yogyakarta — Sheet1_Kebakaran Hutan Dan Lahan': 'Data Kota Yogyakarta — Sheet1_Kebakaran Hutan Dan Lahan', 'Data Kota Yogyakarta — Sheet1_Kekeringan': 'Data Kota Yogyakarta — Sheet1_Kekeringan', 'Data Kota Yogyakarta — Sheet1_Tanah Longsor': 'Data Kota Yogyakarta — Sheet1_Tanah Longsor', 'Data Kota Yogyakarta — Sheet1_Tingkat Kerawanan Bencana': 'Indeks Potensi Bencana', 'Data Kota Yogyakarta — Sheet1_Kategori Kepadatan Penduduk': 'Tingkat Kepadatan Penduduk', 'Data Kota Yogyakarta — Sheet1_Kategori Bencana': 'Tingkat Kerawanan Bencana', 'Graf_Kpd': 'Graf_Kpd', 'Graf_Benc': 'Graf_Benc', 'popupinfo': 'popupinfo', 'Info': 'Info', });
lyr_PotensiBencana_3.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'METADATA': 'Hidden', 'TIPADM': 'Hidden', 'WADMKC': 'TextEdit', 'WADMKD': 'Hidden', 'WADMKK': 'Hidden', 'WADMPR': 'Hidden', 'LUAS': 'Hidden', 'Field': 'Hidden', 'Data Kota Yogyakarta — Sheet1_No': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Luas (ha)': 'TextEdit', 'Data Kota Yogyakarta — Sheet1_Penduduk (ribu)': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kepadatan Penduduk (per km2)': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Banjir': 'TextEdit', 'Data Kota Yogyakarta — Sheet1_Cuaca Ekstrem': 'TextEdit', 'Data Kota Yogyakarta — Sheet1_Erupsi Gunung Api': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang / Abrasi': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang Dan Abrasi': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Gempabumi': 'TextEdit', 'Data Kota Yogyakarta — Sheet1_Kebakaran Hutan Dan Lahan': 'TextEdit', 'Data Kota Yogyakarta — Sheet1_Kekeringan': 'TextEdit', 'Data Kota Yogyakarta — Sheet1_Tanah Longsor': 'TextEdit', 'Data Kota Yogyakarta — Sheet1_Tingkat Kerawanan Bencana': 'TextEdit', 'Data Kota Yogyakarta — Sheet1_Kategori Kepadatan Penduduk': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kategori Bencana': 'TextEdit', });
lyr_KepadatanPenduduk_4.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'METADATA': 'Hidden', 'TIPADM': 'Hidden', 'WADMKC': 'TextEdit', 'WADMKD': 'Hidden', 'WADMKK': 'Hidden', 'WADMPR': 'Hidden', 'LUAS': 'Hidden', 'Field': 'Hidden', 'Data Kota Yogyakarta — Sheet1_No': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Luas (ha)': 'TextEdit', 'Data Kota Yogyakarta — Sheet1_Penduduk (ribu)': 'TextEdit', 'Data Kota Yogyakarta — Sheet1_Kepadatan Penduduk (per km2)': 'TextEdit', 'Data Kota Yogyakarta — Sheet1_Banjir': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Cuaca Ekstrem': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Erupsi Gunung Api': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang / Abrasi': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang Dan Abrasi': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Gempabumi': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kebakaran Hutan Dan Lahan': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kekeringan': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Tanah Longsor': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Tingkat Kerawanan Bencana': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kategori Kepadatan Penduduk': 'TextEdit', 'Data Kota Yogyakarta — Sheet1_Kategori Bencana': 'Hidden', });
lyr_BatasKecamatan_5.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'METADATA': 'Hidden', 'TIPADM': 'Hidden', 'WADMKC': 'Hidden', 'WADMKD': 'Hidden', 'WADMKK': 'Hidden', 'WADMPR': 'Hidden', 'LUAS': 'Hidden', 'Field': 'Hidden', 'Data Kota Yogyakarta — Sheet1_No': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Luas (ha)': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Penduduk (ribu)': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kepadatan Penduduk (per km2)': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Banjir': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Cuaca Ekstrem': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Erupsi Gunung Api': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang / Abrasi': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang Dan Abrasi': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Gempabumi': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kebakaran Hutan Dan Lahan': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kekeringan': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Tanah Longsor': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Tingkat Kerawanan Bencana': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kategori Kepadatan Penduduk': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kategori Bencana': 'Hidden', });
lyr_Kecamatan_6.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'METADATA': 'Hidden', 'TIPADM': 'Hidden', 'WADMKC': 'TextEdit', 'WADMKD': 'Hidden', 'WADMKK': 'Hidden', 'WADMPR': 'Hidden', 'LUAS': 'Hidden', 'Field': 'Hidden', 'Data Kota Yogyakarta — Sheet1_No': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Luas (ha)': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Penduduk (ribu)': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kepadatan Penduduk (per km2)': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Banjir': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Cuaca Ekstrem': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Erupsi Gunung Api': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang / Abrasi': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Gelombang Pasang Dan Abrasi': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Gempabumi': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kebakaran Hutan Dan Lahan': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kekeringan': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Tanah Longsor': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Tingkat Kerawanan Bencana': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kategori Kepadatan Penduduk': 'Hidden', 'Data Kota Yogyakarta — Sheet1_Kategori Bencana': 'Hidden', 'Graf_Kpd': 'Hidden', 'Graf_Benc': 'Hidden', 'popupinfo': 'Hidden', 'Info': 'TextEdit', });
lyr_PotensiBencana_3.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'Data Kota Yogyakarta — Sheet1_Luas (ha)': 'inline label - always visible', 'Data Kota Yogyakarta — Sheet1_Banjir': 'inline label - always visible', 'Data Kota Yogyakarta — Sheet1_Cuaca Ekstrem': 'inline label - always visible', 'Data Kota Yogyakarta — Sheet1_Gempabumi': 'inline label - always visible', 'Data Kota Yogyakarta — Sheet1_Kebakaran Hutan Dan Lahan': 'inline label - always visible', 'Data Kota Yogyakarta — Sheet1_Kekeringan': 'inline label - always visible', 'Data Kota Yogyakarta — Sheet1_Tanah Longsor': 'inline label - always visible', 'Data Kota Yogyakarta — Sheet1_Tingkat Kerawanan Bencana': 'inline label - always visible', 'Data Kota Yogyakarta — Sheet1_Kategori Bencana': 'inline label - always visible', });
lyr_KepadatanPenduduk_4.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'Data Kota Yogyakarta — Sheet1_Luas (ha)': 'inline label - always visible', 'Data Kota Yogyakarta — Sheet1_Penduduk (ribu)': 'inline label - always visible', 'Data Kota Yogyakarta — Sheet1_Kepadatan Penduduk (per km2)': 'inline label - always visible', 'Data Kota Yogyakarta — Sheet1_Kategori Kepadatan Penduduk': 'inline label - always visible', });
lyr_BatasKecamatan_5.set('fieldLabels', {});
lyr_Kecamatan_6.set('fieldLabels', {'WADMKC': 'no label', 'Info': 'header label - visible with data', });
lyr_Kecamatan_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});