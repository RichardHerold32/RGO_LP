/**
 * Level 2 results: every student on the Level 2 results sheet, qualified or not, with their score.
 * Columns are matched by their heading, so their order does not matter. An empty score shows
 * as "Not available". Everything here can be read by anyone who opens the site.
 */
const table = `
| Grade | Reg. no. | Name                                | Branch         | Score     | Status                     |
|-------|----------|-------------------------------------|----------------|-----------|----------------------------|
| 6     | RGO-1691 | SYEDA MADEEHA UNNISA                | Saroor Nagar   | 100 / 100 | Qualified for Grand Finale |
| 6     | RGO-1703 | KANTHEM KARTHIKEYA                  | Saroor Nagar   | 74 / 100  | Qualified for Grand Finale |
| 6     | RGO-1429 | RANGU VEDANSH                       | Santoshnagar   | 70 / 100  | Qualified for Grand Finale |
| 6     | RGO-1686 | SUHRUD KARTHIKEYA ABHARAPUDI        | Saroor Nagar   | 67 / 100  | Qualified for Grand Finale |
| 6     | RGO-1417 | LAKSH GOUD                          | Santoshnagar   | 66 / 100  | Qualified for Grand Finale |
| 6     | RGO-0008 | karthikeya                          | Keesara        | 66 / 100  | Qualified for Grand Finale |
| 6     | RGO-0001 | S. HANVITH                          | Keesara        | 66 / 100  | Qualified for Grand Finale |
| 6     | RGO-1896 | Mothe Anvith Reddy                  | Nacharam       | 61 / 100  | Qualified for Grand Finale |
| 6     | RGO-2042 | Aaditi jagtap                       | Saroor Nagar   | 61 / 100  | Not Qualified              |
| 6     | RGO-0132 | Amay mareddy                        | Avis           | 59 / 100  | Not Qualified              |
| 6     | RGO-1423 | MOHAMMED ABUBAKAR UDDIN             | Santoshnagar   | 58 / 100  | Not Qualified              |
| 6     | RGO-0002 | Mahonath                            | Keesara        | 57 / 100  | Not Qualified              |
| 6     | RGO-1942 | SOHAM SARKAR                        | Nacharam       | 56 / 100  | Not Qualified              |
| 6     | RGO-1926 | UTKARSH JAIN                        | Nacharam       | 55 / 100  | Not Qualified              |
| 6     | RGO-1179 | Nihaal                              | Nadergul       | 55 / 100  | Not Qualified              |
| 6     | RGO-2046 | Komirishetti Pranav                 | Nacharam       | 53 / 100  | Not Qualified              |
| 6     | RGO-1877 | PALTERU KUSHIL                      | Nacharam       | 53 / 100  | Not Qualified              |
| 6     | RGO-1119 | BATHULA SHOURYA                     | Nadergul       | 47 / 100  | Not Qualified              |
| 6     | RGO-1894 | SHOURYA BOJJA                       | Nacharam       | 45 / 100  | Not Qualified              |
| 6     | RGO-1880 | PRASHANTH KANKANALA                 | Nacharam       | 44 / 100  | Not Qualified              |
| 6     | RGO-0691 | Aaditya Prakash Sharma              | Bowenpally     | 44 / 100  | Not Qualified              |
| 6     | RGO-1122 | Siddharth Mehta                     | Nadergul       | 43 / 100  | Not Qualified              |
| 6     | RGO-1885 | BHAVESH                             | Nacharam       | 43 / 100  | Not Qualified              |
| 6     | RGO-0718 | Yashvasin                           | Bowenpally     | 42 / 100  | Not Qualified              |
| 6     | RGO-1887 | Vivaan                              | Nacharam       | 42 / 100  | Not Qualified              |
| 6     | RGO-1154 | HARSHITH                            | Nadergul       | 42 / 100  | Not Qualified              |
| 6     | RGO-1898 | HITHESH REDDY BODANAPU              | Nacharam       | 42 / 100  | Not Qualified              |
| 6     | RGO-1881 | YUVAAN SACHINKUMAR BOLLU            | Nacharam       | 41 / 100  | Not Qualified              |
| 6     | RGO-0213 | SWAPNIL ROY                         | Alwal          | 41 / 100  | Not Qualified              |
| 6     | RGO-1897 | Anay                                | Nacharam       | 41 / 100  | Not Qualified              |
| 6     | RGO-0045 | Aryan Appani                        | Mahendra Hills | 40 / 100  | Not Qualified              |
| 6     | RGO-1689 | Podichetti Aashrith Krishna         | Saroor Nagar   | 40 / 100  | Not Qualified              |
| 6     | RGO-1477 | AAVYA                               | Gandipet       | 39 / 100  | Not Qualified              |
| 6     | RGO-1103 | N. SNIGDHA                          | Nadergul       | 38 / 100  | Not Qualified              |
| 6     | RGO-0031 | Harshil M                           | Mahendra Hills | 37 / 100  | Not Qualified              |
| 6     | RGO-0192 | P NIHANTH                           | Alwal          | 37 / 100  | Not Qualified              |
| 6     | RGO-1872 | Himakesh                            | Nacharam       | 35 / 100  | Not Qualified              |
| 6     | RGO-1871 | Sai Atulya Susarla                  | Nacharam       | 35 / 100  | Not Qualified              |
| 6     | RGO-2061 | Daksh Deep                          | Aerocity       | 34 / 100  | Not Qualified              |
| 6     | RGO-0202 | Sondur Parinithi                    | Alwal          | 34 / 100  | Not Qualified              |
| 6     | RGO-0178 | K RITHWIK                           | Alwal          | 34 / 100  | Not Qualified              |
| 6     | RGO-1893 | ANUROOP MITRA                       | Nacharam       | 34 / 100  | Not Qualified              |
| 6     | RGO-1469 | Radhuram                            | Gandipet       | 34 / 100  | Not Qualified              |
| 6     | RGO-1925 | GOKUL HARSHITH REDDY JADA           | Nacharam       | 33 / 100  | Not Qualified              |
| 6     | RGO-1111 | M.Avyukth Reddy                     | Nadergul       | 33 / 100  | Not Qualified              |
| 6     | RGO-1924 | KOLIPAKA PRIANSH                    | Nacharam       | 33 / 100  | Not Qualified              |
| 6     | RGO-0234 | ARNAV TAMMISHETTY                   | Alwal          | 33 / 100  | Not Qualified              |
| 6     | RGO-1460 | Guhan                               | Gandipet       | 32 / 100  | Not Qualified              |
| 6     | RGO-1151 | Prudhvi                             | Nadergul       | 31 / 100  | Not Qualified              |
| 6     | RGO-1890 | Ritvik Kumar                        | Nacharam       | 31 / 100  | Not Qualified              |
| 6     | RGO-1910 | NUKALA SAICHARAN REDDY              | Nacharam       | 31 / 100  | Not Qualified              |
| 6     | RGO-0440 | Maitreya                            | Boduppal       | 31 / 100  | Not Qualified              |
| 6     | RGO-1090 | GUGULOTHU RIHAAN                    | Nadergul       | 30 / 100  | Not Qualified              |
| 6     | RGO-1781 | G.PRAVASTH                          | Tirumalagiri   | 30 / 100  | Not Qualified              |
| 6     | RGO-1108 | ANANYA                              | Nadergul       | 30 / 100  | Not Qualified              |
| 6     | RGO-0432 | K. Deepsika                         | Boduppal       | 29 / 100  | Not Qualified              |
| 6     | RGO-0397 | SATHVIK PATHURI                     | Bachupally     | 29 / 100  | Not Qualified              |
| 6     | RGO-1889 | Vaidika                             | Nacharam       | 29 / 100  | Not Qualified              |
| 6     | RGO-0209 | KETI DHWANI                         | Alwal          | 28 / 100  | Not Qualified              |
| 6     | RGO-0208 | TAPASYA NEGI                        | Alwal          | 28 / 100  | Not Qualified              |
| 6     | RGO-0210 | SAI CHETAN RITHWIK GIDIJALA         | Alwal          | 28 / 100  | Not Qualified              |
| 6     | RGO-1867 | Aadhya pranavi. Vakacharla          | Nacharam       | 26 / 100  | Not Qualified              |
| 6     | RGO-1930 | ansh hemdev                         | Nacharam       | 26 / 100  | Not Qualified              |
| 6     | RGO-1882 | NISCHAL AYANSH PANNALA              | Nacharam       | 26 / 100  | Not Qualified              |
| 6     | RGO-1874 | Nidhin                              | Nacharam       | 25 / 100  | Not Qualified              |
| 6     | RGO-2047 | Sai Ansh                            | Nacharam       | 25 / 100  | Not Qualified              |
| 6     | RGO-1899 | SAPAVAT SUCHIT CHAUHAN              | Nacharam       | 25 / 100  | Not Qualified              |
| 6     | RGO-1763 | PARTH KUMAR TIWARI                  | Thumukunta     | 25 / 100  | Not Qualified              |
| 6     | RGO-1932 | AYESHA HASAN                        | Nacharam       | 25 / 100  | Not Qualified              |
| 6     | RGO-0487 | N.Srithikdev                        | Boduppal       | 25 / 100  | Not Qualified              |
| 6     | RGO-1206 | MRINENI EESHWATH PRANAV             | Nadergul       | 24 / 100  | Not Qualified              |
| 6     | RGO-1938 | VIHAAN ALLURI                       | Nacharam       | 24 / 100  | Not Qualified              |
| 6     | RGO-1203 | MOHAMMED TAUHEED                    | Nadergul       | 23 / 100  | Not Qualified              |
| 6     | RGO-1175 | Ovi Avadhoot Khandekar              | Nadergul       | 22 / 100  | Not Qualified              |
| 6     | RGO-1097 | NAINEEKA SAMANTA                    | Nadergul       | 22 / 100  | Not Qualified              |
| 6     | RGO-1947 | KAVYA MOHANTY                       | Nacharam       | 22 / 100  | Not Qualified              |
| 6     | RGO-1943 | DHRUV MULAY                         | Nacharam       | 22 / 100  | Not Qualified              |
| 6     | RGO-0430 | A.Sahith                            | Boduppal       | 22 / 100  | Not Qualified              |
| 6     | RGO-1697 | Ved Vihaan Parandkar                | Saroor Nagar   | 21 / 100  | Not Qualified              |
| 6     | RGO-1917 | Aadhithri                           | Nacharam       | 21 / 100  | Not Qualified              |
| 6     | RGO-1685 | Jaya Saharsh Bezawada               | Saroor Nagar   | 21 / 100  | Not Qualified              |
| 6     | RGO-1952 | Hrishikesh                          | Nacharam       | 21 / 100  | Not Qualified              |
| 6     | RGO-0495 | P.Supratheek                        | Boduppal       | 21 / 100  | Not Qualified              |
| 6     | RGO-1559 | DEV NAIR                            | Pocharam       | 20 / 100  | Not Qualified              |
| 6     | RGO-1470 | Aarav                               | Gandipet       | 20 / 100  | Not Qualified              |
| 6     | RGO-0098 | ZEYAN TANVEER                       | Aerocity       | 20 / 100  | Not Qualified              |
| 6     | RGO-1176 | Aadhya singh                        | Nadergul       | 20 / 100  | Not Qualified              |
| 6     | RGO-0211 | AAASVI VIJAY BAGADKAR               | Alwal          | 18 / 100  | Not Qualified              |
| 6     | RGO-0496 | Gudi Shivansh Reddy                 | Boduppal       | 18 / 100  | Not Qualified              |
| 6     | RGO-0193 | TIRUVEEDHULA PURVEESRI              | Alwal          | 18 / 100  | Not Qualified              |
| 6     | RGO-1114 | EESHA NAYANA                        | Nadergul       | 17 / 100  | Not Qualified              |
| 6     | RGO-1842 | Anveda                              | Sagar Road     | 17 / 100  | Not Qualified              |
| 6     | RGO-0241 | NANDAN MANOJ                        | Alwal          | 16 / 100  | Not Qualified              |
| 6     | RGO-0106 | M SREEMAN                           | Aerocity       | 16 / 100  | Not Qualified              |
| 6     | RGO-1192 | PARTH KUMAR SHAW                    | Nadergul       | 14 / 100  | Not Qualified              |
| 6     | RGO-1921 | Sree keshava kulkarni               | Nacharam       | 14 / 100  | Not Qualified              |
| 6     | RGO-1582 | Kushal Basappa Asundi               | Pocharam       | 13 / 100  | Not Qualified              |
| 6     | RGO-1155 | SHRUTI                              | Nadergul       | 12 / 100  | Not Qualified              |
| 6     | RGO-1695 | Somasi Tarini                       | Saroor Nagar   | 10 / 100  | Not Qualified              |
| 6     | RGO-1127 | ABHIGNA VARDHANAPU                  | Nadergul       | 10 / 100  | Not Qualified              |
| 6     | RGO-1904 | MEENAKSHI KASTURI                   | Nacharam       | 9 / 100   | Not Qualified              |
| 6     | RGO-1210 | ASHWIRA REDDY                       | Nadergul       | 5 / 100   | Not Qualified              |
| 6     | RGO-0690 | R Maanashri                         | Bowenpally     |           | Not Qualified              |
| 7     | RGO-1214 | Sarthak Singh                       | Nadergul       | 70 / 100  | Not Qualified              |
| 7     | RGO-0901 | Shashwat Pandey                     | Nacharam       | 69 / 100  | Qualified for Grand Finale |
| 7     | RGO-0738 | Dhairya Mishra                      | Bowenpally     | 67 / 100  | Qualified for Grand Finale |
| 7     | RGO-1711 | MOHAMMED OWAIS                      | Saroor Nagar   | 58 / 100  | Qualified for Grand Finale |
| 7     | RGO-0145 | Jaswitha Marrapu                    | Avis           | 58 / 100  | Qualified for Grand Finale |
| 7     | RGO-0065 | Krishik                             | Mahendra Hills | 54 / 100  | Qualified for Grand Finale |
| 7     | RGO-0248 | A Hanish Chandra                    | Alwal          | 52 / 100  | Qualified for Grand Finale |
| 7     | RGO-0957 | Yashas Nandan                       | Nacharam       | 52 / 100  | Qualified for Grand Finale |
| 7     | RGO-1730 | K Jesvitha                          | Saroor Nagar   | 52 / 100  | Qualified for Grand Finale |
| 7     | RGO-1221 | Jayesh Nath Tiwari                  | Nadergul       | 49 / 100  | Not Qualified              |
| 7     | RGO-0974 | Ishaan Bhattacharjee                | Nacharam       | 49 / 100  | Not Qualified              |
| 7     | RGO-0021 | AYAAN Paul                          | Keesara        | 49 / 100  | Not Qualified              |
| 7     | RGO-0991 | VIVAAN                              | Nacharam       | 49 / 100  | Not Qualified              |
| 7     | RGO-1795 | SHREYANSH                           | Tirumalagiri   | 49 / 100  | Not Qualified              |
| 7     | RGO-1302 | Jaanvi Gutha                        | Nadergul       | 47 / 100  | Not Qualified              |
| 7     | RGO-1264 | R Veeksha                           | Nadergul       | 44 / 100  | Not Qualified              |
| 7     | RGO-0060 | Vihan Bansal                        | Mahendra Hills | 44 / 100  | Not Qualified              |
| 7     | RGO-0066 | Divyansh                            | Mahendra Hills | 42 / 100  | Not Qualified              |
| 7     | RGO-0923 | GRAHEET REDDY A                     | Nacharam       | 41 / 100  | Not Qualified              |
| 7     | RGO-0940 | Mohsin                              | Nacharam       | 41 / 100  | Not Qualified              |
| 7     | RGO-1511 | Murari                              | Gandipet       | 41 / 100  | Not Qualified              |
| 7     | RGO-1228 | ABHINAV                             | Nadergul       | 39 / 100  | Not Qualified              |
| 7     | RGO-1212 | Anish Ankireddypalle                | Nadergul       | 39 / 100  | Not Qualified              |
| 7     | RGO-0158 | SUSAN RAJ SAHA                      | Avis           | 38 / 100  | Not Qualified              |
| 7     | RGO-0883 | Sai Pavan Tej                       | Nacharam       | 38 / 100  | Not Qualified              |
| 7     | RGO-2054 | Nethan M                            | Nacharam       | 38 / 100  | Not Qualified              |
| 7     | RGO-0971 | SHREYAS                             | Nacharam       | 37 / 100  | Not Qualified              |
| 7     | RGO-0990 | Srihaan mosam                       | Nacharam       | 37 / 100  | Not Qualified              |
| 7     | RGO-0910 | Prithaj Nath                        | Nacharam       | 37 / 100  | Not Qualified              |
| 7     | RGO-0936 | Virinchi                            | Nacharam       | 36 / 100  | Not Qualified              |
| 7     | RGO-2052 | N Charvik                           | Nacharam       | 35 / 100  | Not Qualified              |
| 7     | RGO-0980 | Manvi Pandey                        | Nacharam       | 35 / 100  | Not Qualified              |
| 7     | RGO-0052 | Udhav Sharma                        | Mahendra Hills | 35 / 100  | Not Qualified              |
| 7     | RGO-0946 | Ashmith                             | Nacharam       | 34 / 100  | Not Qualified              |
| 7     | RGO-0931 | Akshaj                              | Nacharam       | 34 / 100  | Not Qualified              |
| 7     | RGO-1495 | Haneesh                             | Gandipet       | 34 / 100  | Not Qualified              |
| 7     | RGO-0589 | T.Varushka                          | Boduppal       | 33 / 100  | Not Qualified              |
| 7     | RGO-0271 | Sidharth kalakuntla                 | Alwal          | 33 / 100  | Not Qualified              |
| 7     | RGO-0759 | VEDURLA YASHWITHA                   | Bowenpally     | 32 / 100  | Not Qualified              |
| 7     | RGO-1229 | Yashvik                             | Nadergul       | 31 / 100  | Not Qualified              |
| 7     | RGO-1220 | Tusya karthikeya                    | Nadergul       | 31 / 100  | Not Qualified              |
| 7     | RGO-1610 | KOTHAKAPU TRISHULESHWAR             | Pocharam       | 31 / 100  | Not Qualified              |
| 7     | RGO-1234 | Aryan                               | Nadergul       | 31 / 100  | Not Qualified              |
| 7     | RGO-0062 | AnkolikaMitra                       | Mahendra Hills | 31 / 100  | Not Qualified              |
| 7     | RGO-0961 | Madhavan Chary                      | Nacharam       | 31 / 100  | Not Qualified              |
| 7     | RGO-0563 | y. Hanshik Reddy                    | Boduppal       | 30 / 100  | Not Qualified              |
| 7     | RGO-0147 | B Lavith                            | Avis           | 30 / 100  | Not Qualified              |
| 7     | RGO-0900 | Shardul Gupta                       | Nacharam       | 30 / 100  | Not Qualified              |
| 7     | RGO-1225 | K. Anvay reddy                      | Nadergul       | 30 / 100  | Not Qualified              |
| 7     | RGO-2056 | Bhuvisree D                         | Nacharam       | 30 / 100  | Not Qualified              |
| 7     | RGO-0978 | RYAN                                | Nacharam       | 29 / 100  | Not Qualified              |
| 7     | RGO-2057 | D Haridrakshi                       | Nacharam       | 28 / 100  | Not Qualified              |
| 7     | RGO-1217 | Aaditya Pradhan                     | Nadergul       | 27 / 100  | Not Qualified              |
| 7     | RGO-0902 | Pranav Shastry                      | Nacharam       | 27 / 100  | Not Qualified              |
| 7     | RGO-0509 | E.Sahasra                           | Boduppal       | 27 / 100  | Not Qualified              |
| 7     | RGO-1728 | DHRUVA ERUVENTI                     | Saroor Nagar   | 26 / 100  | Not Qualified              |
| 7     | RGO-1219 | Shaurya thakur                      | Nadergul       | 26 / 100  | Not Qualified              |
| 7     | RGO-0905 | R Asmitha                           | Nacharam       | 26 / 100  | Not Qualified              |
| 7     | RGO-0947 | P Sai Riddhish                      | Nacharam       | 26 / 100  | Not Qualified              |
| 7     | RGO-0937 | Varenya                             | Nacharam       | 26 / 100  | Not Qualified              |
| 7     | RGO-0740 | Dhriti Dugar                        | Bowenpally     | 25 / 100  | Not Qualified              |
| 7     | RGO-0909 | Harshil Agarwal                     | Nacharam       | 25 / 100  | Not Qualified              |
| 7     | RGO-0890 | Saanvi Reddy                        | Nacharam       | 25 / 100  | Not Qualified              |
| 7     | RGO-0907 | B Prahas Karthik                    | Nacharam       | 24 / 100  | Not Qualified              |
| 7     | RGO-0951 | S. VIKRAMADITYA                     | Nacharam       | 24 / 100  | Not Qualified              |
| 7     | RGO-0592 | Nikhil Sissharath                   | Boduppal       | 24 / 100  | Not Qualified              |
| 7     | RGO-1492 | Arnav.D                             | Gandipet       | 24 / 100  | Not Qualified              |
| 7     | RGO-0874 | Mikail Mohammad Amaan               | Nacharam       | 24 / 100  | Not Qualified              |
| 7     | RGO-1482 | Shikhar Rathod                      | Gandipet       | 23 / 100  | Not Qualified              |
| 7     | RGO-0058 | Vihana Jain                         | Mahendra Hills | 23 / 100  | Not Qualified              |
| 7     | RGO-1859 | Varshith                            | Sagar Road     | 22 / 100  | Not Qualified              |
| 7     | RGO-0761 | KOMARULA DHAKSH                     | Bowenpally     | 22 / 100  | Not Qualified              |
| 7     | RGO-1734 | REDDY YASHMITHA                     | Saroor Nagar   | 21 / 100  | Not Qualified              |
| 7     | RGO-0938 | T. Aarush                           | Nacharam       | 21 / 100  | Not Qualified              |
| 7     | RGO-0944 | Jaya Mahadev                        | Nacharam       | 21 / 100  | Not Qualified              |
| 7     | RGO-0952 | Suryaansh                           | Nacharam       | 21 / 100  | Not Qualified              |
| 7     | RGO-0958 | Advaita Ratnagiri                   | Nacharam       | 21 / 100  | Not Qualified              |
| 7     | RGO-0527 | Samanyu ChettiReddy                 | Boduppal       | 20 / 100  | Not Qualified              |
| 7     | RGO-0881 | Kriday Thota                        | Nacharam       | 20 / 100  | Not Qualified              |
| 7     | RGO-0921 | HARSHIL RATHORE                     | Nacharam       | 19 / 100  | Not Qualified              |
| 7     | RGO-0933 | Vanshika                            | Nacharam       | 19 / 100  | Not Qualified              |
| 7     | RGO-1719 | D NEHALI                            | Saroor Nagar   | 18 / 100  | Not Qualified              |
| 7     | RGO-0799 | Raghav ji Vats                      | Bowenpally     | 18 / 100  | Not Qualified              |
| 7     | RGO-0898 | Agnij Mukherjee                     | Nacharam       | 18 / 100  | Not Qualified              |
| 7     | RGO-0987 | Pratyusha Rallapalli                | Nacharam       | 18 / 100  | Not Qualified              |
| 7     | RGO-0068 | Pranav S Kowta                      | Mahendra Hills | 18 / 100  | Not Qualified              |
| 7     | RGO-0939 | Aashwath Gautam                     | Nacharam       | 16 / 100  | Not Qualified              |
| 7     | RGO-1211 | Herish Sankar                       | Nadergul       | 16 / 100  | Not Qualified              |
| 7     | RGO-0252 | Bhuvadheesh Sambari                 | Alwal          | 15 / 100  | Not Qualified              |
| 7     | RGO-0588 | P-karthik Sai                       | Boduppal       | 15 / 100  | Not Qualified              |
| 7     | RGO-1301 | purvi Khumanthem                    | Nadergul       | 15 / 100  | Not Qualified              |
| 7     | RGO-1768 | MEDISETTY SAANVI NIDHI              | Thumukunta     | 13 / 100  | Not Qualified              |
| 7     | RGO-0771 | Sabarish                            | Bowenpally     | 10 / 100  | Not Qualified              |
| 7     | RGO-1977 | MRIDANSH REDDY                      | Aerocity       | 10 / 100  | Not Qualified              |
| 7     | RGO-1236 | shaanvi                             | Nadergul       | 10 / 100  | Not Qualified              |
| 7     | RGO-0590 | Veekshith                           | Boduppal       | 9 / 100   | Not Qualified              |
| 7     | RGO-1215 | K. Akshith                          | Nadergul       | 9 / 100   | Not Qualified              |
| 7     | RGO-0775 | Yukesteswar                         | Bowenpally     | 9 / 100   | Not Qualified              |
| 7     | RGO-1287 | T.Advaith                           | Nadergul       | 9 / 100   | Not Qualified              |
| 7     | RGO-0408 | Kusumanchi Bharadwaj                | Bachupally     | 9 / 100   | Not Qualified              |
| 7     | RGO-0297 | J Siva Sahasrad                     | Alwal          | 8 / 100   | Not Qualified              |
| 7     | RGO-1812 | MANNSREEJAN                         | Tirumalagiri   | 5 / 100   | Not Qualified              |
| 7     | RGO-0993 | KARADAGATTU SHREYAN                 | Nacharam       | 1 / 100   | Not Qualified              |
| 7     | RGO-0930 | AARUSH VIHAAN REDDY NUKALA          | Nacharam       |           | Not Qualified              |
| 8     | RGO-1751 | LAKSHMI PRANAVI DARAM               | Saroor Nagar   | 100 / 100 | Qualified for Grand Finale |
| 8     | RGO-1753 | MANDADI MANASWINI REDDY             | Saroor Nagar   | 100 / 100 | Qualified for Grand Finale |
| 8     | RGO-1757 | KOTAGIRI ARJUN                      | Saroor Nagar   | 84 / 100  | Qualified for Grand Finale |
| 8     | RGO-1036 | AGNISH MUKHERJEE                    | Nacharam       | 83 / 100  | Qualified for Grand Finale |
| 8     | RGO-1005 | G. SHANMUKHA AKSHATH                | Nacharam       | 78 / 100  | Qualified for Grand Finale |
| 8     | RGO-1041 | Aniket kalakuntla                   | Nacharam       | 78 / 100  | Qualified for Grand Finale |
| 8     | RGO-0081 | Aryahi Padhan                       | Mahendra Hills | 70 / 100  | Qualified for Grand Finale |
| 8     | RGO-1011 | ADITYA KASHYAP                      | Nacharam       | 69 / 100  | Qualified for Grand Finale |
| 8     | RGO-1755 | ROHAN REDDY BOLLA                   | Saroor Nagar   | 67 / 100  | Not Qualified              |
| 8     | RGO-1037 | EKANSH KUMAR                        | Nacharam       | 65 / 100  | Not Qualified              |
| 8     | RGO-1376 | Ujwal                               | Nadergul       | 65 / 100  | Not Qualified              |
| 8     | RGO-1031 | TRINAY SINGH KSHATHRI               | Nacharam       | 60 / 100  | Not Qualified              |
| 8     | RGO-1028 | Saatviik Monga                      | Nacharam       | 60 / 100  | Not Qualified              |
| 8     | RGO-1310 | B Shravan Kumar Reddy               | Nadergul       | 58 / 100  | Not Qualified              |
| 8     | RGO-1743 | AGNIHOTRA SUPREETH DATTA            | Saroor Nagar   | 55 / 100  | Not Qualified              |
| 8     | RGO-1742 | ORUGANTI SRI SKANDA SAMANVITHA      | Saroor Nagar   | 54 / 100  | Not Qualified              |
| 8     | RGO-1740 | P TARINI SHYAM                      | Saroor Nagar   | 54 / 100  | Not Qualified              |
| 8     | RGO-1367 | Mayank                              | Nadergul       | 53 / 100  | Not Qualified              |
| 8     | RGO-1016 | DEETHYA BATLA                       | Nacharam       | 51 / 100  | Not Qualified              |
| 8     | RGO-1057 | Shakkari venkata sai                | Nacharam       | 51 / 100  | Not Qualified              |
| 8     | RGO-1068 | Bhuvi                               | Nacharam       | 50 / 100  | Not Qualified              |
| 8     | RGO-0084 | Taran Adarsh Reddy                  | Mahendra Hills | 49 / 100  | Not Qualified              |
| 8     | RGO-1034 | KALLE SAKETH RAM                    | Nacharam       | 49 / 100  | Not Qualified              |
| 8     | RGO-1744 | SAI AADITYA DEVARASETTY             | Saroor Nagar   | 48 / 100  | Not Qualified              |
| 8     | RGO-0028 | bharath                             | Keesara        | 47 / 100  | Not Qualified              |
| 8     | RGO-0817 | PRITHISH                            | Bowenpally     | 46 / 100  | Not Qualified              |
| 8     | RGO-1372 | Aanya                               | Nadergul       | 45 / 100  | Not Qualified              |
| 8     | RGO-0413 | P.Sarvanan Sarath Chandra           | Bachupally     | 45 / 100  | Not Qualified              |
| 8     | RGO-1304 | Sathvik                             | Nadergul       | 45 / 100  | Not Qualified              |
| 8     | RGO-0811 | AAYAN KUMAR                         | Bowenpally     | 44 / 100  | Not Qualified              |
| 8     | RGO-1371 | Arjun Krithik                       | Nadergul       | 44 / 100  | Not Qualified              |
| 8     | RGO-1332 | Sanvika.V                           | Nadergul       | 44 / 100  | Not Qualified              |
| 8     | RGO-1021 | T ARNAV                             | Nacharam       | 44 / 100  | Not Qualified              |
| 8     | RGO-0358 | Sai Pragnay                         | Alwal          | 43 / 100  | Not Qualified              |
| 8     | RGO-1306 | Srikrishna                          | Nadergul       | 42 / 100  | Not Qualified              |
| 8     | RGO-1046 | Priyansh dandge                     | Nacharam       | 42 / 100  | Not Qualified              |
| 8     | RGO-1004 | JISHNU MIHIR                        | Nacharam       | 42 / 100  | Not Qualified              |
| 8     | RGO-1395 | Shashvat Pathak                     | Nadergul       | 41 / 100  | Not Qualified              |
| 8     | RGO-2049 | Aarush Meher                        | Nacharam       | 41 / 100  | Not Qualified              |
| 8     | RGO-0372 | BADDAM AASHRITH REDDY               | Alwal          | 40 / 100  | Not Qualified              |
| 8     | RGO-1032 | PRANAV R NAIR                       | Nacharam       | 40 / 100  | Not Qualified              |
| 8     | RGO-1312 | Saharsh Reddy                       | Nadergul       | 40 / 100  | Not Qualified              |
| 8     | RGO-1518 | A. Ashwin                           | Gandipet       | 40 / 100  | Not Qualified              |
| 8     | RGO-2048 | KUSHAL PARKIPANDLA                  | Nacharam       | 40 / 100  | Not Qualified              |
| 8     | RGO-1050 | MONISH GADDAMEEDI                   | Nacharam       | 39 / 100  | Not Qualified              |
| 8     | RGO-1368 | prateek yadav                       | Nadergul       | 38 / 100  | Not Qualified              |
| 8     | RGO-0835 | RAGHAVENDRA SINGH                   | Bowenpally     | 38 / 100  | Not Qualified              |
| 8     | RGO-1996 | LAKSHYADEEP                         | Aerocity       | 37 / 100  | Not Qualified              |
| 8     | RGO-1516 | Jasmita Ravindar Varakala           | Gandipet       | 37 / 100  | Not Qualified              |
| 8     | RGO-1025 | URVAKSH                             | Nacharam       | 37 / 100  | Not Qualified              |
| 8     | RGO-0085 | Aarnav                              | Mahendra Hills | 37 / 100  | Not Qualified              |
| 8     | RGO-2005 | MARWA                               | Aerocity       | 37 / 100  | Not Qualified              |
| 8     | RGO-1541 | Rithul polysetty                    | Gandipet       | 37 / 100  | Not Qualified              |
| 8     | RGO-2004 | SAMVIT                              | Aerocity       | 36 / 100  | Not Qualified              |
| 8     | RGO-0818 | AVANTIKA SHARMA                     | Bowenpally     | 36 / 100  | Not Qualified              |
| 8     | RGO-1537 | Aditya Bhargav                      | Gandipet       | 36 / 100  | Not Qualified              |
| 8     | RGO-0373 | MUGALA AKSHAY REDDY                 | Alwal          | 36 / 100  | Not Qualified              |
| 8     | RGO-1521 | Aadvik konduri                      | Gandipet       | 35 / 100  | Not Qualified              |
| 8     | RGO-0161 | UDITH VEMA                          | Avis           | 35 / 100  | Not Qualified              |
| 8     | RGO-0360 | Davidi Ashvik Reddy                 | Alwal          | 35 / 100  | Not Qualified              |
| 8     | RGO-1024 | ANAGHA MAITRI                       | Nacharam       | 34 / 100  | Not Qualified              |
| 8     | RGO-1039 | Yeluguri Jashwanth Reddy            | Nacharam       | 34 / 100  | Not Qualified              |
| 8     | RGO-0415 | SRAVANA DRUTHI JADA                 | Bachupally     | 33 / 100  | Not Qualified              |
| 8     | RGO-1070 | Gadapa Shreyas                      | Nacharam       | 33 / 100  | Not Qualified              |
| 8     | RGO-1022 | KRITTIKA                            | Nacharam       | 33 / 100  | Not Qualified              |
| 8     | RGO-1545 | Anish Medam                         | Gandipet       | 32 / 100  | Not Qualified              |
| 8     | RGO-1346 | Yasovardhan                         | Nadergul       | 32 / 100  | Not Qualified              |
| 8     | RGO-0813 | TANUSH LALWANI                      | Bowenpally     | 32 / 100  | Not Qualified              |
| 8     | RGO-1353 | Aredla Saanvi Reddy                 | Nadergul       | 32 / 100  | Not Qualified              |
| 8     | RGO-1334 | Bheeshma                            | Nadergul       | 31 / 100  | Not Qualified              |
| 8     | RGO-0367 | Harshith Kanna                      | Alwal          | 31 / 100  | Not Qualified              |
| 8     | RGO-0370 | B ruthvik Reddy                     | Alwal          | 30 / 100  | Not Qualified              |
| 8     | RGO-1363 | D. Mahith Reddy                     | Nadergul       | 29 / 100  | Not Qualified              |
| 8     | RGO-1747 | GURRAM AMAN                         | Saroor Nagar   | 29 / 100  | Not Qualified              |
| 8     | RGO-0316 | GATTU ADRIJA                        | Alwal          | 29 / 100  | Not Qualified              |
| 8     | RGO-1006 | I. PRATHYUSH KUMAR                  | Nacharam       | 29 / 100  | Not Qualified              |
| 8     | RGO-1333 | Aarav Aggarwal                      | Nadergul       | 28 / 100  | Not Qualified              |
| 8     | RGO-0330 | GAJULA AKHIRA NANDAN                | Alwal          | 28 / 100  | Not Qualified              |
| 8     | RGO-1746 | P DHEERAJ REDDY                     | Saroor Nagar   | 27 / 100  | Not Qualified              |
| 8     | RGO-1362 | K.. Deekshith Reddy                 | Nadergul       | 26 / 100  | Not Qualified              |
| 8     | RGO-1339 | Adhrit Tiwari                       | Nadergul       | 25 / 100  | Not Qualified              |
| 8     | RGO-0375 | MANKALA LAKSHMI NARASIMHA GIRINDHRA | Alwal          | 24 / 100  | Not Qualified              |
| 8     | RGO-0168 | KAUSHAL PRAKASH BUDARPU             | Avis           | 24 / 100  | Not Qualified              |
| 8     | RGO-0822 | AAYUSH PAUL                         | Bowenpally     | 24 / 100  | Not Qualified              |
| 8     | RGO-1364 | G. Ritayin Reddy                    | Nadergul       | 23 / 100  | Not Qualified              |
| 8     | RGO-1668 | PENUGUDURU CHANDRAHASS              | Pocharam       | 23 / 100  | Not Qualified              |
| 8     | RGO-0826 | KRIVI REDDY                         | Bowenpally     | 23 / 100  | Not Qualified              |
| 8     | RGO-1316 | Aarnavi Saha                        | Nadergul       | 22 / 100  | Not Qualified              |
| 8     | RGO-0680 | N.Preetham                          | Boduppal       | 22 / 100  | Not Qualified              |
| 8     | RGO-1815 | DEEPA.M                             | Tirumalagiri   | 22 / 100  | Not Qualified              |
| 8     | RGO-1524 | Darsh Arinjay                       | Gandipet       | 22 / 100  | Not Qualified              |
| 8     | RGO-1840 | MOHAMMAD FAIZUL HAQ                 | Tirumalagiri   | 22 / 100  | Not Qualified              |
| 8     | RGO-1777 | ERRI DEEKSHITHA REDDY               | Thumukunta     | 20 / 100  | Not Qualified              |
| 8     | RGO-0821 | ANVITHA                             | Bowenpally     | 19 / 100  | Not Qualified              |
| 8     | RGO-1325 | Gada Varnika                        | Nadergul       | 19 / 100  | Not Qualified              |
| 8     | RGO-0676 | P.Chaitra vardhan                   | Boduppal       | 19 / 100  | Not Qualified              |
| 8     | RGO-2009 | L RITHVIK                           | Aerocity       | 17 / 100  | Not Qualified              |
| 8     | RGO-1396 | Sadiq                               | Nadergul       | 16 / 100  | Not Qualified              |
| 8     | RGO-0672 | D.Shiva vardhini                    | Boduppal       | 16 / 100  | Not Qualified              |
| 8     | RGO-0681 | B.Aarush Reddy                      | Boduppal       | 15 / 100  | Not Qualified              |
| 8     | RGO-1750 | MANAN BHANDARI                      | Saroor Nagar   | 14 / 100  | Not Qualified              |
| 8     | RGO-1331 | Ekshitha                            | Nadergul       | 13 / 100  | Not Qualified              |
| 8     | RGO-1863 | Kruthik Dutta                       | Sagar Road     | 9 / 100   | Not Qualified              |
`;

export default table;
