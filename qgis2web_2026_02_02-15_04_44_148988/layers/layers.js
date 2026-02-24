ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([1415386.757923, 6179653.387832, 2049362.428104, 6644802.387832]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://tile.osm.org/{z}/{x}/{y}.png'
            })
        });
/*var lyr_LetecksnmekRortofotoZK_1 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO_WM/MapServer/tile/{z}/{y}/{x}", //http://geoportal.cuzk.cz/WMS_ORTOFOTO_PUB/WMService.aspx?
                              attributions: '&nbsp;&middot; <a href="http://geoportal.cuzk.cz">Český úřad zeměměřický a katastrální</a>',
                              params: {
                                "LAYERS": "GR_ORTFOTORGB",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Letecký snímek ČR – ortofoto ČÚZK',
                            popuplayertitle: 'Letecký snímek ČR – ortofoto ČÚZK',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_LetecksnmekRortofotoZK_1, 0]);
var format_luttrasa_2 = new ol.format.GeoJSON();
var features_luttrasa_2 = format_luttrasa_2.readFeatures(json_luttrasa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_luttrasa_2 = new ol.source.Vector({
    attributions: ' ',
});*/
var lyr_LetecksnmekRortofotoZK_1 = new ol.layer.Tile({
    source: new ol.source.XYZ({
        url: "https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO_WM/MapServer/tile/{z}/{y}/{x}",
        attributions: '&nbsp;&middot; <a href="http://geoportal.cuzk.cz">Český úřad zeměměřický a katastrální</a>',
    }),
    title: 'Letecký snímek ČR – ortofoto ČÚZK',
    popuplayertitle: 'Letecký snímek ČR – ortofoto ČÚZK',
    //type: 'base', // Přidáním 'base' zajistíte, že se bude chovat jako podkladová mapa
    opacity: 1.000000,
});

// Tento řádek ponechte, jak ho máte v souboru
wms_layers.push([lyr_LetecksnmekRortofotoZK_1, 0]);
var format_luttrasa_2 = new ol.format.GeoJSON();
var features_luttrasa_2 = format_luttrasa_2.readFeatures(json_luttrasa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_luttrasa_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_luttrasa_2.addFeatures(features_luttrasa_2);
var lyr_luttrasa_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_luttrasa_2, 
                style: style_luttrasa_2,
                popuplayertitle: 'žlutá trasa',
                interactive: true,
                title: '<img src="styles/legend/luttrasa_2.png" /> žlutá trasa'
            });
var format_zelentrasa_3 = new ol.format.GeoJSON();
var features_zelentrasa_3 = format_zelentrasa_3.readFeatures(json_zelentrasa_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_zelentrasa_3 = new ol.source.Vector({
    attributions: ' ',
});

jsonSource_zelentrasa_3.addFeatures(features_zelentrasa_3);
var lyr_zelentrasa_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_zelentrasa_3, 
                style: style_zelentrasa_3,
                popuplayertitle: 'zelená trasa',
                interactive: true,
                title: '<img src="styles/legend/zelentrasa_3.png" /> zelená trasa'
            });
var format_modrtrasa_4 = new ol.format.GeoJSON();
var features_modrtrasa_4 = format_modrtrasa_4.readFeatures(json_modrtrasa_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_modrtrasa_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_modrtrasa_4.addFeatures(features_modrtrasa_4);
var lyr_modrtrasa_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_modrtrasa_4, 
                style: style_modrtrasa_4,
                popuplayertitle: 'modrá trasa',
                interactive: true,
                title: '<img src="styles/legend/modrtrasa_4.png" /> modrá trasa'
            });
var format_erventrasa_5 = new ol.format.GeoJSON();
var features_erventrasa_5 = format_erventrasa_5.readFeatures(json_erventrasa_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_erventrasa_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_erventrasa_5.addFeatures(features_erventrasa_5);
var lyr_erventrasa_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_erventrasa_5, 
                style: style_erventrasa_5,
                popuplayertitle: 'červená trasa',
                interactive: true,
                title: '<img src="styles/legend/erventrasa_5.png" /> červená trasa'
            });
var format_stanicemimostezku_6 = new ol.format.GeoJSON();
var features_stanicemimostezku_6 = format_stanicemimostezku_6.readFeatures(json_stanicemimostezku_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_stanicemimostezku_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_stanicemimostezku_6.addFeatures(features_stanicemimostezku_6);
cluster_stanicemimostezku_6 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_stanicemimostezku_6
});
var lyr_stanicemimostezku_6 = new ol.layer.Vector({
                declutter: false,
                source:cluster_stanicemimostezku_6, 
                style: style_stanicemimostezku_6,
                popuplayertitle: 'stanice mimo stezku',
                interactive: true,
                title: '<img src="styles/legend/stanicemimostezku_6.png" /> stanice mimo stezku'
            });
var format_zelenstanice_7 = new ol.format.GeoJSON();
var features_zelenstanice_7 = format_zelenstanice_7.readFeatures(json_zelenstanice_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_zelenstanice_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_zelenstanice_7.addFeatures(features_zelenstanice_7);
cluster_zelenstanice_7 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_zelenstanice_7
});
var lyr_zelenstanice_7 = new ol.layer.Vector({
                declutter: false,
                source:cluster_zelenstanice_7, 
                style: style_zelenstanice_7,
                popuplayertitle: 'zelená stanice',
                interactive: true,
                title: '<img src="styles/legend/zelenstanice_7.png" /> zelená stanice'
            });
var format_modrstanice_8 = new ol.format.GeoJSON();
var features_modrstanice_8 = format_modrstanice_8.readFeatures(json_modrstanice_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_modrstanice_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_modrstanice_8.addFeatures(features_modrstanice_8);
cluster_modrstanice_8 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_modrstanice_8
});
var lyr_modrstanice_8 = new ol.layer.Vector({
                declutter: false,
                source:cluster_modrstanice_8, 
                style: style_modrstanice_8,
                popuplayertitle: 'modrá stanice',
                interactive: true,
                title: '<img src="styles/legend/modrstanice_8.png" /> modrá stanice'
            });
var format_ervenstanice_9 = new ol.format.GeoJSON();
var features_ervenstanice_9 = format_ervenstanice_9.readFeatures(json_ervenstanice_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ervenstanice_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ervenstanice_9.addFeatures(features_ervenstanice_9);
cluster_ervenstanice_9 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_ervenstanice_9
});
var lyr_ervenstanice_9 = new ol.layer.Vector({
                declutter: false,
                source:cluster_ervenstanice_9, 
                style: style_ervenstanice_9,
                popuplayertitle: 'červená stanice',
                interactive: true,
                title: '<img src="styles/legend/ervenstanice_9.png" /> červená stanice'
            });
var group_Stanice = new ol.layer.Group({
                                layers: [lyr_stanicemimostezku_6,lyr_zelenstanice_7,lyr_modrstanice_8,lyr_ervenstanice_9,],
                                fold: 'open',
                                title: 'Stanice'});
var group_Stezky = new ol.layer.Group({
                                layers: [lyr_luttrasa_2,lyr_zelentrasa_3,lyr_modrtrasa_4,lyr_erventrasa_5,],
                                fold: 'open',
                                title: 'Stezky'});

lyr_OpenStreetMap_0.setVisible(true);lyr_LetecksnmekRortofotoZK_1.setVisible(false);lyr_luttrasa_2.setVisible(true);lyr_zelentrasa_3.setVisible(true);lyr_modrtrasa_4.setVisible(true);lyr_erventrasa_5.setVisible(true);lyr_stanicemimostezku_6.setVisible(true);lyr_zelenstanice_7.setVisible(true);lyr_modrstanice_8.setVisible(true);lyr_ervenstanice_9.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_LetecksnmekRortofotoZK_1,group_Stezky,group_Stanice];
lyr_luttrasa_2.set('fieldAliases', {'Id': 'Id', 'typ': 'typ', 'layer': 'layer', 'path': 'path', 'délka (km': 'délka (km)', });
lyr_zelentrasa_3.set('fieldAliases', {'Id': 'Id', 'typ': 'typ', 'layer': 'layer', 'path': 'path', 'délka (km': 'délka (km)', });
lyr_modrtrasa_4.set('fieldAliases', {'Id': 'Id', 'typ': 'typ', 'layer': 'layer', 'path': 'path', 'délka (km': 'délka (km)', });
lyr_erventrasa_5.set('fieldAliases', {'Id': 'Id', 'typ': 'typ', 'layer': 'layer', 'path': 'path', 'délka (km': 'délka (km)', });
lyr_stanicemimostezku_6.set('fieldAliases', {'id': 'id', 'název': 'název', 'ustájení': 'ustájení', 'ubytován': 'ubytování', 'kontakt': 'kontakt', 'adresa': 'adresa', 'GPS': 'GPS souřadnice', 'trasa': 'trasa', 'poznámka': 'poznámka', 'layer': 'layer', 'path': 'path', });
lyr_zelenstanice_7.set('fieldAliases', {'id': 'id', 'název': 'název', 'ustájení': 'ustájení', 'ubytován': 'ubytování', 'kontakt': 'kontakt', 'adresa': 'adresa', 'GPS': 'GPS souřadnice', 'trasa': 'trasa', 'poznámka': 'poznámka', 'layer': 'layer', 'path': 'path', });
lyr_modrstanice_8.set('fieldAliases', {'id': 'id', 'název': 'název', 'ustájení': 'ustájení', 'ubytován': 'ubytování', 'kontakt': 'kontakt', 'adresa': 'adresa', 'GPS': 'GPS souřadnice', 'trasa': 'trasa', 'poznámka': 'poznámka', 'layer': 'layer', 'path': 'path', });
lyr_ervenstanice_9.set('fieldAliases', {'id': 'id', 'název': 'název', 'ustájení': 'ustájení', 'ubytován': 'ubytování', 'kontakt': 'kontakt', 'adresa': 'adresa', 'GPS': 'GPS souřadnice', 'trasa': 'trasa', 'poznámka': 'poznámka', 'layer': 'layer', 'path': 'path', });
lyr_luttrasa_2.set('fieldImages', {'Id': 'Range', 'typ': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'délka (km': 'TextEdit', });
lyr_zelentrasa_3.set('fieldImages', {'Id': 'Range', 'typ': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'délka (km': 'TextEdit', });
lyr_modrtrasa_4.set('fieldImages', {'Id': 'Range', 'typ': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'délka (km': 'TextEdit', });
lyr_erventrasa_5.set('fieldImages', {'Id': 'Range', 'typ': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'délka (km': 'TextEdit', });
lyr_stanicemimostezku_6.set('fieldImages', {'id': 'TextEdit', 'název': 'TextEdit', 'ustájení': 'TextEdit', 'ubytován': 'TextEdit', 'kontakt': 'TextEdit', 'adresa': 'TextEdit', 'GPS': 'TextEdit', 'trasa': 'TextEdit', 'poznámka': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_zelenstanice_7.set('fieldImages', {'id': 'TextEdit', 'název': 'TextEdit', 'ustájení': 'TextEdit', 'ubytován': 'TextEdit', 'kontakt': 'TextEdit', 'adresa': 'TextEdit', 'GPS': 'TextEdit', 'trasa': 'TextEdit', 'poznámka': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_modrstanice_8.set('fieldImages', {'id': 'TextEdit', 'název': 'TextEdit', 'ustájení': 'TextEdit', 'ubytován': 'TextEdit', 'kontakt': 'TextEdit', 'adresa': 'TextEdit', 'GPS': 'TextEdit', 'trasa': 'TextEdit', 'poznámka': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_ervenstanice_9.set('fieldImages', {'id': 'TextEdit', 'název': 'TextEdit', 'ustájení': 'TextEdit', 'ubytován': 'TextEdit', 'kontakt': 'TextEdit', 'adresa': 'TextEdit', 'GPS': 'TextEdit', 'trasa': 'TextEdit', 'poznámka': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_luttrasa_2.set('fieldLabels', {'Id': 'hidden field', 'typ': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', 'délka (km': 'inline label - always visible', });
lyr_zelentrasa_3.set('fieldLabels', {'Id': 'hidden field', 'typ': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', 'délka (km': 'inline label - always visible', });
lyr_modrtrasa_4.set('fieldLabels', {'Id': 'hidden field', 'typ': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', 'délka (km': 'inline label - always visible', });
lyr_erventrasa_5.set('fieldLabels', {'Id': 'hidden field', 'typ': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', 'délka (km': 'inline label - always visible', });
lyr_stanicemimostezku_6.set('fieldLabels', {'id': 'hidden field', 'název': 'inline label - always visible', 'ustájení': 'inline label - always visible', 'ubytován': 'inline label - always visible', 'kontakt': 'inline label - always visible', 'adresa': 'inline label - always visible', 'GPS': 'inline label - always visible', 'trasa': 'inline label - visible with data', 'poznámka': 'inline label - visible with data', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_zelenstanice_7.set('fieldLabels', {'id': 'hidden field', 'název': 'inline label - always visible', 'ustájení': 'inline label - always visible', 'ubytován': 'inline label - always visible', 'kontakt': 'inline label - always visible', 'adresa': 'inline label - always visible', 'GPS': 'inline label - always visible', 'trasa': 'inline label - visible with data', 'poznámka': 'inline label - visible with data', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_modrstanice_8.set('fieldLabels', {'id': 'hidden field', 'název': 'inline label - always visible', 'ustájení': 'inline label - always visible', 'ubytován': 'inline label - always visible', 'kontakt': 'inline label - always visible', 'adresa': 'inline label - always visible', 'GPS': 'inline label - always visible', 'trasa': 'inline label - visible with data', 'poznámka': 'inline label - visible with data', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_ervenstanice_9.set('fieldLabels', {'id': 'hidden field', 'název': 'inline label - always visible', 'ustájení': 'inline label - always visible', 'ubytován': 'inline label - always visible', 'kontakt': 'inline label - always visible', 'adresa': 'inline label - always visible', 'GPS': 'inline label - always visible', 'trasa': 'inline label - visible with data', 'poznámka': 'inline label - visible with data', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_ervenstanice_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});