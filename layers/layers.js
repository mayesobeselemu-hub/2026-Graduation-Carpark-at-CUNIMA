ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([35.172834, -15.828703, 35.179939, -15.824707]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Cafeteria_1 = new ol.format.GeoJSON();
var features_Cafeteria_1 = format_Cafeteria_1.readFeatures(json_Cafeteria_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Cafeteria_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cafeteria_1.addFeatures(features_Cafeteria_1);
var lyr_Cafeteria_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cafeteria_1, 
                style: style_Cafeteria_1,
                popuplayertitle: 'Cafeteria',
                interactive: true,
                title: '<img src="styles/legend/Cafeteria_1.png" /> Cafeteria'
            });
var format_Classrooms_2 = new ol.format.GeoJSON();
var features_Classrooms_2 = format_Classrooms_2.readFeatures(json_Classrooms_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Classrooms_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Classrooms_2.addFeatures(features_Classrooms_2);
var lyr_Classrooms_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Classrooms_2, 
                style: style_Classrooms_2,
                popuplayertitle: 'Classrooms',
                interactive: true,
                title: '<img src="styles/legend/Classrooms_2.png" /> Classrooms'
            });
var format_SNE_3 = new ol.format.GeoJSON();
var features_SNE_3 = format_SNE_3.readFeatures(json_SNE_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SNE_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SNE_3.addFeatures(features_SNE_3);
var lyr_SNE_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SNE_3, 
                style: style_SNE_3,
                popuplayertitle: 'SNE',
                interactive: true,
                title: '<img src="styles/legend/SNE_3.png" /> SNE'
            });
var format_Demoprimary_4 = new ol.format.GeoJSON();
var features_Demoprimary_4 = format_Demoprimary_4.readFeatures(json_Demoprimary_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Demoprimary_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Demoprimary_4.addFeatures(features_Demoprimary_4);
var lyr_Demoprimary_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Demoprimary_4, 
                style: style_Demoprimary_4,
                popuplayertitle: 'Demo primary',
                interactive: true,
                title: '<img src="styles/legend/Demoprimary_4.png" /> Demo primary'
            });
var format_Library_5 = new ol.format.GeoJSON();
var features_Library_5 = format_Library_5.readFeatures(json_Library_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Library_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Library_5.addFeatures(features_Library_5);
var lyr_Library_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Library_5, 
                style: style_Library_5,
                popuplayertitle: 'Library',
                interactive: true,
                title: '<img src="styles/legend/Library_5.png" /> Library'
            });
var format_Somebuidings_6 = new ol.format.GeoJSON();
var features_Somebuidings_6 = format_Somebuidings_6.readFeatures(json_Somebuidings_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Somebuidings_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Somebuidings_6.addFeatures(features_Somebuidings_6);
var lyr_Somebuidings_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Somebuidings_6, 
                style: style_Somebuidings_6,
                popuplayertitle: 'Some buidings',
                interactive: true,
                title: '<img src="styles/legend/Somebuidings_6.png" /> Some buidings'
            });
var format_Theatres_7 = new ol.format.GeoJSON();
var features_Theatres_7 = format_Theatres_7.readFeatures(json_Theatres_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Theatres_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Theatres_7.addFeatures(features_Theatres_7);
var lyr_Theatres_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Theatres_7, 
                style: style_Theatres_7,
                popuplayertitle: 'Theatres',
                interactive: true,
                title: '<img src="styles/legend/Theatres_7.png" /> Theatres'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Cafeteria_1.setVisible(true);lyr_Classrooms_2.setVisible(true);lyr_SNE_3.setVisible(true);lyr_Demoprimary_4.setVisible(true);lyr_Library_5.setVisible(true);lyr_Somebuidings_6.setVisible(true);lyr_Theatres_7.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Cafeteria_1,lyr_Classrooms_2,lyr_SNE_3,lyr_Demoprimary_4,lyr_Library_5,lyr_Somebuidings_6,lyr_Theatres_7];
lyr_Cafeteria_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_Classrooms_2.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_SNE_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_Demoprimary_4.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_Library_5.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_Somebuidings_6.set('fieldAliases', {'��': '��', 'Ձ��': 'Ձ��', });
lyr_Theatres_7.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_Cafeteria_1.set('fieldImages', {'id': '', 'Name': '', });
lyr_Classrooms_2.set('fieldImages', {'id': '', 'Name': '', });
lyr_SNE_3.set('fieldImages', {'id': '', 'Name': '', });
lyr_Demoprimary_4.set('fieldImages', {'id': '', 'Name': '', });
lyr_Library_5.set('fieldImages', {'id': '', 'Name': '', });
lyr_Somebuidings_6.set('fieldImages', {'��': '', 'Ձ��': '', });
lyr_Theatres_7.set('fieldImages', {'id': '', 'Name': '', });
lyr_Cafeteria_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_Classrooms_2.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_SNE_3.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_Demoprimary_4.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_Library_5.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_Somebuidings_6.set('fieldLabels', {'��': 'no label', 'Ձ��': 'no label', });
lyr_Theatres_7.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_Theatres_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});