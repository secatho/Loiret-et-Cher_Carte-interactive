var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_RisquedePrcariteAlimentaire_1 = new ol.format.GeoJSON();
var features_RisquedePrcariteAlimentaire_1 = format_RisquedePrcariteAlimentaire_1.readFeatures(json_RisquedePrcariteAlimentaire_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RisquedePrcariteAlimentaire_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RisquedePrcariteAlimentaire_1.addFeatures(features_RisquedePrcariteAlimentaire_1);
var lyr_RisquedePrcariteAlimentaire_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RisquedePrcariteAlimentaire_1, 
                style: style_RisquedePrcariteAlimentaire_1,
                popuplayertitle: 'Risque de Précarite Alimentaire',
                interactive: true,
    title: 'Risque de Précarite Alimentaire<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_1_0.png" /> Le plus bas<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_1_1.png" /> Bas<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_1_2.png" /> Moyen<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_1_3.png" /> Elevé<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_1_4.png" /> Le plus elevé<br />' });
var format_DispositifsCher_2 = new ol.format.GeoJSON();
var features_DispositifsCher_2 = format_DispositifsCher_2.readFeatures(json_DispositifsCher_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DispositifsCher_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DispositifsCher_2.addFeatures(features_DispositifsCher_2);
var lyr_DispositifsCher_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DispositifsCher_2, 
                style: style_DispositifsCher_2,
                popuplayertitle: 'Dispositifs Cher',
                interactive: true,
    title: 'Dispositifs Cher<br />\
    <img src="styles/legend/DispositifsCher_2_0.png" /> Accueil de jour<br />\
    <img src="styles/legend/DispositifsCher_2_1.png" /> Atelier cuisine<br />\
    <img src="styles/legend/DispositifsCher_2_2.png" /> Camion itinérant<br />\
    <img src="styles/legend/DispositifsCher_2_3.png" /> Distribution de repas<br />\
    <img src="styles/legend/DispositifsCher_2_4.png" /> Épicerie sociale<br />\
    <img src="styles/legend/DispositifsCher_2_5.png" /> Épicerie sociale et solidaire<br />\
    <img src="styles/legend/DispositifsCher_2_6.png" /> Espace famille<br />\
    <img src="styles/legend/DispositifsCher_2_7.png" /> Jardin solidaire<br />\
    <img src="styles/legend/DispositifsCher_2_8.png" /> Panier alimentaire<br />\
    <img src="styles/legend/DispositifsCher_2_9.png" /> Restaurant social / solidaire<br />\
    <img src="styles/legend/DispositifsCher_2_10.png" /> <br />' });
var format_VillesCher_3 = new ol.format.GeoJSON();
var features_VillesCher_3 = format_VillesCher_3.readFeatures(json_VillesCher_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VillesCher_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VillesCher_3.addFeatures(features_VillesCher_3);
var lyr_VillesCher_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VillesCher_3, 
                style: style_VillesCher_3,
                popuplayertitle: 'Villes Cher',
                interactive: true,
                title: '<img src="styles/legend/VillesCher_3.png" /> Villes Cher'
            });
var format_DispositfsLoiret_4 = new ol.format.GeoJSON();
var features_DispositfsLoiret_4 = format_DispositfsLoiret_4.readFeatures(json_DispositfsLoiret_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DispositfsLoiret_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DispositfsLoiret_4.addFeatures(features_DispositfsLoiret_4);
var lyr_DispositfsLoiret_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DispositfsLoiret_4, 
                style: style_DispositfsLoiret_4,
                popuplayertitle: 'Dispositfs Loiret',
                interactive: true,
    title: 'Dispositfs Loiret<br />\
    <img src="styles/legend/DispositfsLoiret_4_0.png" /> Accueil de jour<br />\
    <img src="styles/legend/DispositfsLoiret_4_1.png" /> Atelier cuisine<br />\
    <img src="styles/legend/DispositfsLoiret_4_2.png" /> Camion itinérant<br />\
    <img src="styles/legend/DispositfsLoiret_4_3.png" /> Colis bébé<br />\
    <img src="styles/legend/DispositfsLoiret_4_4.png" /> Cuisine partagée<br />\
    <img src="styles/legend/DispositfsLoiret_4_5.png" /> Distribution de repas<br />\
    <img src="styles/legend/DispositfsLoiret_4_6.png" /> Épicerie sociale et solidaire<br />\
    <img src="styles/legend/DispositfsLoiret_4_7.png" /> Épicerie solidaire<br />\
    <img src="styles/legend/DispositfsLoiret_4_8.png" /> Espace famille<br />\
    <img src="styles/legend/DispositfsLoiret_4_9.png" /> Jardin solidaire<br />\
    <img src="styles/legend/DispositfsLoiret_4_10.png" /> Panier alimentaire<br />\
    <img src="styles/legend/DispositfsLoiret_4_11.png" /> Resto social<br />\
    <img src="styles/legend/DispositfsLoiret_4_12.png" /> <br />' });
var format_VillesLoiret_5 = new ol.format.GeoJSON();
var features_VillesLoiret_5 = format_VillesLoiret_5.readFeatures(json_VillesLoiret_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VillesLoiret_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VillesLoiret_5.addFeatures(features_VillesLoiret_5);
var lyr_VillesLoiret_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VillesLoiret_5, 
                style: style_VillesLoiret_5,
                popuplayertitle: 'Villes Loiret',
                interactive: true,
                title: '<img src="styles/legend/VillesLoiret_5.png" /> Villes Loiret'
            });

lyr_OSMStandard_0.setVisible(true);lyr_RisquedePrcariteAlimentaire_1.setVisible(true);lyr_DispositifsCher_2.setVisible(true);lyr_VillesCher_3.setVisible(true);lyr_DispositfsLoiret_4.setVisible(true);lyr_VillesLoiret_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_RisquedePrcariteAlimentaire_1,lyr_DispositifsCher_2,lyr_VillesCher_3,lyr_DispositfsLoiret_4,lyr_VillesLoiret_5];
lyr_RisquedePrcariteAlimentaire_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'CODE_SIREN': 'CODE_SIREN', 'NOM': 'NOM', 'NATURE': 'NATURE', 'Population': 'Population', 'score_fina': 'score_fina', 'Territoire': 'Territoire', 'layer': 'layer', 'path': 'path', 'Estimation du public en risque': 'Estimation du public en risque', 'Public accueili': 'Public accueili', 'Dispositifs': 'Dispositifs', });
lyr_DispositifsCher_2.set('fieldAliases', {'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les conditions d\'accès': 'Les conditions d\'accès', 'Le type de public accueilli': 'Le type de public accueilli', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_VillesCher_3.set('fieldAliases', {'id': 'id', 'Villes': 'Villes', 'X': 'X', 'Y': 'Y', });
lyr_DispositfsLoiret_4.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Structures': 'Structures', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'Les conditions d\'accès': 'Les conditions d\'accès', 'Le type de public accueilli': 'Le type de public accueilli', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_VillesLoiret_5.set('fieldAliases', {'Ville': 'Ville', 'X': 'X', 'Y': 'Y', });
lyr_RisquedePrcariteAlimentaire_1.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'CODE_SIREN': 'TextEdit', 'NOM': 'TextEdit', 'NATURE': 'TextEdit', 'Population': 'Range', 'score_fina': 'TextEdit', 'Territoire': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'Estimation du public en risque': 'TextEdit', 'Public accueili': 'TextEdit', 'Dispositifs': 'TextEdit', });
lyr_DispositifsCher_2.set('fieldImages', {'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les conditions d\'accès': 'TextEdit', 'Le type de public accueilli': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_VillesCher_3.set('fieldImages', {'id': 'TextEdit', 'Villes': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_DispositfsLoiret_4.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Structures': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'Les conditions d\'accès': 'TextEdit', 'Le type de public accueilli': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_VillesLoiret_5.set('fieldImages', {'Ville': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_RisquedePrcariteAlimentaire_1.set('fieldLabels', {'fid': 'hidden field', 'ID': 'hidden field', 'CODE_SIREN': 'hidden field', 'NOM': 'no label', 'NATURE': 'hidden field', 'Population': 'inline label - always visible', 'score_fina': 'hidden field', 'Territoire': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', 'Estimation du public en risque': 'inline label - always visible', 'Public accueili': 'inline label - always visible', 'Dispositifs': 'inline label - always visible', });
lyr_DispositifsCher_2.set('fieldLabels', {'rowId': 'hidden field', 'Nom de la structure': 'inline label - always visible', 'Adresse postale': 'inline label - always visible', 'Ville': 'inline label - always visible', 'Code Postal': 'inline label - always visible', 'L\'adresse email': 'hidden field', 'Numéros de téléphone': 'hidden field', 'Les conditions d\'accès': 'inline label - always visible', 'Le type de public accueilli': 'hidden field', 'Les services': 'inline label - always visible', 'Le lien de la fiche soliguide': 'inline label - always visible', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_VillesCher_3.set('fieldLabels', {'id': 'hidden field', 'Villes': 'no label', 'X': 'hidden field', 'Y': 'hidden field', });
lyr_DispositfsLoiret_4.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Structures': 'inline label - always visible', 'Adresse postale': 'inline label - always visible', 'Ville': 'inline label - always visible', 'Code Postal': 'inline label - always visible', 'Les conditions d\'accès': 'inline label - always visible', 'Le type de public accueilli': 'hidden field', 'Les services': 'inline label - always visible', 'Le lien de la fiche soliguide': 'inline label - always visible', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_VillesLoiret_5.set('fieldLabels', {'Ville': 'no label', 'X': 'hidden field', 'Y': 'hidden field', });
lyr_VillesLoiret_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});