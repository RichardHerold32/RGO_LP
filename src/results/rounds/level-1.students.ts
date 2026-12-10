/**
 * Level 1 results: every student who qualified for Level 2.
 * Paste the table exactly as it comes from the results sheet. Columns are matched by their
 * heading, so their order does not matter, and extra columns are ignored.
 * Rank is left out on purpose: the result check only says whether a student qualified.
 */
const table = `
| Grade | Reg. no. | Name                                | Branch         | Status                 |
|-------|----------|-------------------------------------|----------------|------------------------|
| 6     | RGO-1894 | SHOURYA BOJJA                       | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1703 | KANTHEM KARTHIKEYA                  | Saroor Nagar   | Qualified for Level -2 |
| 6     | RGO-0440 | Maitreya                            | Boduppal       | Qualified for Level -2 |
| 6     | RGO-1686 | SUHRUD KARTHIKEYA ABHARAPUDI        | Saroor Nagar   | Qualified for Level -2 |
| 6     | RGO-0691 | Aaditya Prakash Sharma              | Bowenpally     | Qualified for Level -2 |
| 6     | RGO-0031 | Harshil M                           | Mahendra Hills | Qualified for Level -2 |
| 6     | RGO-1942 | SOHAM SARKAR                        | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1691 | SYEDA MADEEHA UNNISA                | Saroor Nagar   | Qualified for Level -2 |
| 6     | RGO-1881 | YUVAAN SACHINKUMAR BOLLU            | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1887 | Vivaan                              | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1179 | Nihaal                              | Nadergul       | Qualified for Level -2 |
| 6     | RGO-1947 | KAVYA MOHANTY                       | Nacharam       | Qualified for Level -2 |
| 6     | RGO-0132 | Amay mareddy                        | Avis           | Qualified for Level -2 |
| 6     | RGO-1926 | UTKARSH JAIN                        | Nacharam       | Qualified for Level -2 |
| 6     | RGO-0208 | TAPASYA NEGI                        | Alwal          | Qualified for Level -2 |
| 6     | RGO-1877 | PALTERU KUSHIL                      | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1154 | HARSHITH                            | Nadergul       | Qualified for Level -2 |
| 6     | RGO-2061 | Daksh Deep                          | Aerocity       | Qualified for Level -2 |
| 6     | RGO-1898 | HITHESH REDDY BODANAPU              | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1417 | LAKSH GOUD                          | Santoshnagar   | Qualified for Level -2 |
| 6     | RGO-1423 | MOHAMMED ABUBAKAR UDDIN             | Santoshnagar   | Qualified for Level -2 |
| 6     | RGO-1885 | BHAVESH                             | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1151 | Prudhvi                             | Nadergul       | Qualified for Level -2 |
| 6     | RGO-1896 | Mothe Anvith Reddy                  | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1122 | Siddharth Mehta                     | Nadergul       | Qualified for Level -2 |
| 6     | RGO-1882 | NISCHAL AYANSH PANNALA              | Nacharam       | Qualified for Level -2 |
| 6     | RGO-0718 | Yashvasin                           | Bowenpally     | Qualified for Level -2 |
| 6     | RGO-0430 | A.Sahith                            | Boduppal       | Qualified for Level -2 |
| 6     | RGO-1097 | NAINEEKA SAMANTA                    | Nadergul       | Qualified for Level -2 |
| 6     | RGO-0209 | KETI DHWANI                         | Alwal          | Qualified for Level -2 |
| 6     | RGO-2046 | Komirishetti Pranav                 | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1910 | NUKALA SAICHARAN REDDY              | Nacharam       | Qualified for Level -2 |
| 6     | RGO-0098 | ZEYAN TANVEER                       | Aerocity       | Qualified for Level -2 |
| 6     | RGO-1155 | SHRUTI                              | Nadergul       | Qualified for Level -2 |
| 6     | RGO-1899 | SAPAVAT SUCHIT CHAUHAN              | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1695 | Somasi Tarini                       | Saroor Nagar   | Qualified for Level -2 |
| 6     | RGO-0213 | SWAPNIL ROY                         | Alwal          | Qualified for Level -2 |
| 6     | RGO-2042 | Aadhiti jagtap                      | Saroor Nagar   | Qualified for Level -2 |
| 6     | RGO-2047 | Sai Ansh                            | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1897 | Anay                                | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1890 | Ritvik Kumar                        | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1872 | Himakesh                            | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1943 | DHRUV MULAY                         | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1559 | DEV NAIR                            | Pocharam       | Qualified for Level -2 |
| 6     | RGO-1192 | PARTH KUMAR SHAW                    | Nadergul       | Qualified for Level -2 |
| 6     | RGO-0496 | Gudi Shivansh Reddy                 | Boduppal       | Qualified for Level -2 |
| 6     | RGO-0106 | M SREEMAN                           | Aerocity       | Qualified for Level -2 |
| 6     | RGO-0178 | K RITHWIK                           | Alwal          | Qualified for Level -2 |
| 6     | RGO-1108 | ANANYA                              | Nadergul       | Qualified for Level -2 |
| 6     | RGO-1924 | KOLIPAKA PRIANSH                    | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1889 | Vaidika                             | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1697 | Ved Vihaan Parandkar                | Saroor Nagar   | Qualified for Level -2 |
| 6     | RGO-1685 | Jaya Saharsh Bezawada               | Saroor Nagar   | Qualified for Level -2 |
| 6     | RGO-0234 | ARNAV TAMMISHETTY                   | Alwal          | Qualified for Level -2 |
| 6     | RGO-0690 | R Maanashri                         | Bowenpally     | Qualified for Level -2 |
| 6     | RGO-0192 | P NIHANTH                           | Alwal          | Qualified for Level -2 |
| 6     | RGO-1470 | Aarav                               | Gandipet       | Qualified for Level -2 |
| 6     | RGO-1429 | RANGU VEDANSH                       | Santoshnagar   | Qualified for Level -2 |
| 6     | RGO-1477 | AAVYA                               | Gandipet       | Qualified for Level -2 |
| 6     | RGO-0241 | NANDAN MANOJ                        | Alwal          | Qualified for Level -2 |
| 6     | RGO-1921 | Sree keshava kulkarni               | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1867 | Aadhya pranavi. Vakacharla          | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1111 | M.Avyukth Reddy                     | Nadergul       | Qualified for Level -2 |
| 6     | RGO-1952 | Hrishikesh                          | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1874 | Nidhin                              | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1904 | MEENAKSHI KASTURI                   | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1880 | PRASHANTH KANKANALA                 | Nacharam       | Qualified for Level -2 |
| 6     | RGO-0002 | Mahonath                            | Keesara        | Qualified for Level -2 |
| 6     | RGO-0008 | karthikeya                          | Keesara        | Qualified for Level -2 |
| 6     | RGO-1460 | Guhan                               | Gandipet       | Qualified for Level -2 |
| 6     | RGO-1689 | Podichetti Aashrith Krishna         | Saroor Nagar   | Qualified for Level -2 |
| 6     | RGO-1893 | ANUROOP MITRA                       | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1203 | MOHAMMED TAUHEED                    | Nadergul       | Qualified for Level -2 |
| 6     | RGO-0495 | P.Supratheek                        | Boduppal       | Qualified for Level -2 |
| 6     | RGO-1119 | BATHULA SHOURYA                     | Nadergul       | Qualified for Level -2 |
| 6     | RGO-0045 | Aryan Appani                        | Mahendra Hills | Qualified for Level -2 |
| 6     | RGO-1175 | Ovi Avadhoot Khandekar              | Nadergul       | Qualified for Level -2 |
| 6     | RGO-1103 | N. SNIGDHA                          | Nadergul       | Qualified for Level -2 |
| 6     | RGO-1925 | GOKUL HARSHITH REDDY JADA           | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1469 | Radhuram                            | Gandipet       | Qualified for Level -2 |
| 6     | RGO-1127 | ABHIGNA VARDHANAPU                  | Nadergul       | Qualified for Level -2 |
| 6     | RGO-1871 | Sai Atulya Susarla                  | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1210 | ASHWIRA REDDY                       | Nadergul       | Qualified for Level -2 |
| 6     | RGO-1582 | Kushal Basappa Asundi               | Pocharam       | Qualified for Level -2 |
| 6     | RGO-1114 | EESHA NAYANA                        | Nadergul       | Qualified for Level -2 |
| 6     | RGO-1930 | ansh hemdev                         | Nacharam       | Qualified for Level -2 |
| 6     | RGO-0202 | Sondur Parinithi                    | Alwal          | Qualified for Level -2 |
| 6     | RGO-1090 | GUGULOTHU RIHAAN                    | Nadergul       | Qualified for Level -2 |
| 6     | RGO-1938 | VIHAAN ALLURI                       | Nacharam       | Qualified for Level -2 |
| 6     | RGO-0210 | SAI CHETAN RITHWIK GIDIJALA         | Alwal          | Qualified for Level -2 |
| 6     | RGO-1932 | AYESHA HASAN                        | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1206 | MRINENI EESHWATH PRANAV             | Nadergul       | Qualified for Level -2 |
| 6     | RGO-0432 | K. Deepsika                         | Boduppal       | Qualified for Level -2 |
| 6     | RGO-1176 | Aadhya singh                        | Nadergul       | Qualified for Level -2 |
| 6     | RGO-0001 | S. HANVITH                          | Keesara        | Qualified for Level -2 |
| 6     | RGO-0193 | TIRUVEEDHULA PURVEESRI              | Alwal          | Qualified for Level -2 |
| 6     | RGO-0397 | SATHVIK PATHURI                     | Bachupally     | Qualified for Level -2 |
| 6     | RGO-0487 | N.Srithikdev                        | Boduppal       | Qualified for Level -2 |
| 6     | RGO-0211 | AAASVI VIJAY BAGADKAR               | Alwal          | Qualified for Level -2 |
| 6     | RGO-1917 | Aadhithri                           | Nacharam       | Qualified for Level -2 |
| 6     | RGO-1763 | PARTH KUMAR TIWARI                  | Thumukunta     | Qualified for Level -2 |
| 6     | RGO-1781 | G.PRAVASTH                          | Tirumalagiri   | Qualified for Level -2 |
| 6     | RGO-1842 | Anveda                              | Sagar Road     | Qualified for Level -2 |
| 7     | RGO-0980 | Manvi Pandey                        | Nacharam       | Qualified for Level -2 |
| 7     | RGO-1221 | Jayesh Nath Tiwari                  | Nadergul       | Qualified for Level -2 |
| 7     | RGO-0898 | Agnij Mukherjee                     | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0563 | y. Hanshik Reddy                    | Boduppal       | Qualified for Level -2 |
| 7     | RGO-1711 | MOHAMMED OWAIS                      | Saroor Nagar   | Qualified for Level -2 |
| 7     | RGO-0991 | VIVAAN                              | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0900 | Shardul Gupta                       | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0738 | Dhairya Mishra                      | Bowenpally     | Qualified for Level -2 |
| 7     | RGO-0158 | SUSAN RAJ SAHA                      | Avis           | Qualified for Level -2 |
| 7     | RGO-0759 | VEDURLA YASHWITHA                   | Bowenpally     | Qualified for Level -2 |
| 7     | RGO-0921 | HARSHIL RATHORE                     | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0923 | GRAHEET REDDY A                     | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0065 | Krishik                             | Mahendra Hills | Qualified for Level -2 |
| 7     | RGO-0145 | Jaswitha Marrapu                    | Avis           | Qualified for Level -2 |
| 7     | RGO-1302 | Jaanvi Gutha                        | Nadergul       | Qualified for Level -2 |
| 7     | RGO-1264 | R Veeksha                           | Nadergul       | Qualified for Level -2 |
| 7     | RGO-0952 | Suryaansh                           | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0958 | Advaita Ratnagiri                   | Nacharam       | Qualified for Level -2 |
| 7     | RGO-1734 | REDDY YASHMITHA                     | Saroor Nagar   | Qualified for Level -2 |
| 7     | RGO-0068 | Pranav S Kowta                      | Mahendra Hills | Qualified for Level -2 |
| 7     | RGO-1730 | K Jesvitha                          | Saroor Nagar   | Qualified for Level -2 |
| 7     | RGO-0938 | T. Aarush                           | Nacharam       | Qualified for Level -2 |
| 7     | RGO-1495 | Haneesh                             | Gandipet       | Qualified for Level -2 |
| 7     | RGO-0799 | Raghav ji Vats                      | Bowenpally     | Qualified for Level -2 |
| 7     | RGO-0931 | Akshaj                              | Nacharam       | Qualified for Level -2 |
| 7     | RGO-1211 | Herish Sankar                       | Nadergul       | Qualified for Level -2 |
| 7     | RGO-0905 | R Asmitha                           | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0909 | Harshil Agarwal                     | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0957 | Yashas Nandan                       | Nacharam       | Qualified for Level -2 |
| 7     | RGO-1719 | D NEHALI                            | Saroor Nagar   | Qualified for Level -2 |
| 7     | RGO-1236 | shaanvi                             | Nadergul       | Qualified for Level -2 |
| 7     | RGO-0060 | Vihan Bansal                        | Mahendra Hills | Qualified for Level -2 |
| 7     | RGO-1228 | ABHINAV                             | Nadergul       | Qualified for Level -2 |
| 7     | RGO-0052 | Udhav Sharma                        | Mahendra Hills | Qualified for Level -2 |
| 7     | RGO-0974 | Ishaan Bhattacharjee                | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0248 | A Hanish Chandra                    | Alwal          | Qualified for Level -2 |
| 7     | RGO-0961 | Madhavan Chary                      | Nacharam       | Qualified for Level -2 |
| 7     | RGO-1234 | Aryan                               | Nadergul       | Qualified for Level -2 |
| 7     | RGO-0297 | J Siva Sahasrad                     | Alwal          | Qualified for Level -2 |
| 7     | RGO-1217 | Aaditya Pradhan                     | Nadergul       | Qualified for Level -2 |
| 7     | RGO-1301 | purvi Khumanthem                    | Nadergul       | Qualified for Level -2 |
| 7     | RGO-2052 | N Charvik                           | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0527 | Samanyu ChettiReddy                 | Boduppal       | Qualified for Level -2 |
| 7     | RGO-0936 | Virinchi                            | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0252 | Bhuvadhessh Sambari                 | Alwal          | Qualified for Level -2 |
| 7     | RGO-0990 | Srihaan mosam                       | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0930 | AARUSH VIHAAN REDDY NUKALA          | Nacharam       | Qualified for Level -2 |
| 7     | RGO-1214 | Sarthak Singh                       | Nadergul       | Qualified for Level -2 |
| 7     | RGO-1220 | Tusya karthikeya                    | Nadergul       | Qualified for Level -2 |
| 7     | RGO-0058 | Vihana Jain                         | Mahendra Hills | Qualified for Level -2 |
| 7     | RGO-0910 | Prithaj Nath                        | Nacharam       | Qualified for Level -2 |
| 7     | RGO-1492 | Arnav.D                             | Gandipet       | Qualified for Level -2 |
| 7     | RGO-2057 | D Haridrakshi                       | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0592 | Nikhil Sissharath                   | Boduppal       | Qualified for Level -2 |
| 7     | RGO-0147 | B Lavith                            | Avis           | Qualified for Level -2 |
| 7     | RGO-0987 | Pratyusha Rallapalli                | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0939 | Aashwath Gautam                     | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0933 | Vanshika                            | Nacharam       | Qualified for Level -2 |
| 7     | RGO-1287 | T.Advaith                           | Nadergul       | Qualified for Level -2 |
| 7     | RGO-1795 | SHREYANSH                           | Tirumalagiri   | Qualified for Level -2 |
| 7     | RGO-2054 | Nethan M                            | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0907 | B Prahas Karthik                    | Nacharam       | Qualified for Level -2 |
| 7     | RGO-1219 | Shaurya thakur                      | Nadergul       | Qualified for Level -2 |
| 7     | RGO-0901 | Shashwat Pandey                     | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0883 | Sai Pavan Tej                       | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0271 | Sidharth kalakuntla                 | Alwal          | Qualified for Level -2 |
| 7     | RGO-0971 | SHREYAS                             | Nacharam       | Qualified for Level -2 |
| 7     | RGO-1229 | Yashvik                             | Nadergul       | Qualified for Level -2 |
| 7     | RGO-0740 | Dhriti Dugar                        | Bowenpally     | Qualified for Level -2 |
| 7     | RGO-0902 | Pranav Shastry                      | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0062 | AnkolikaMitra                       | Mahendra Hills | Qualified for Level -2 |
| 7     | RGO-1610 | KOTHAKAPU TRISHULESHWAR             | Pocharam       | Qualified for Level -2 |
| 7     | RGO-1212 | Anish Ankireddypalle                | Nadergul       | Qualified for Level -2 |
| 7     | RGO-1812 | MANNSREEJAN                         | Tirumalagiri   | Qualified for Level -2 |
| 7     | RGO-1482 | Shikhar Rathod                      | Gandipet       | Qualified for Level -2 |
| 7     | RGO-0978 | RYAN                                | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0066 | Divyansh                            | Mahendra Hills | Qualified for Level -2 |
| 7     | RGO-0940 | Mohsin                              | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0946 | Ashmith                             | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0761 | KOMARULA DHAKSH                     | Bowenpally     | Qualified for Level -2 |
| 7     | RGO-0509 | E.Sahasra                           | Boduppal       | Qualified for Level -2 |
| 7     | RGO-1511 | Murari                              | Gandipet       | Qualified for Level -2 |
| 7     | RGO-0881 | Kriday Thota                        | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0947 | P Sai Riddhish                      | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0890 | Saanvi Reddy                        | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0944 | Jaya Mahadev                        | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0590 | Veekshith                           | Boduppal       | Qualified for Level -2 |
| 7     | RGO-0937 | Varenya                             | Nacharam       | Qualified for Level -2 |
| 7     | RGO-1225 | K. Anvay reddy                      | Nadergul       | Qualified for Level -2 |
| 7     | RGO-0775 | Yukesteswar                         | Bowenpally     | Qualified for Level -2 |
| 7     | RGO-0589 | T.Varushka                          | Boduppal       | Qualified for Level -2 |
| 7     | RGO-2056 | Bhuvisree D                         | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0021 | AYAAN Paul                          | Keesara        | Qualified for Level -2 |
| 7     | RGO-0993 | KARADAGATTU SHREYAN                 | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0771 | Sabarish                            | Bowenpally     | Qualified for Level -2 |
| 7     | RGO-1215 | K. Akshith                          | Nadergul       | Qualified for Level -2 |
| 7     | RGO-0951 | S. VIKRAMADITYA                     | Nacharam       | Qualified for Level -2 |
| 7     | RGO-1728 | DHRUVA ERUVENTI                     | Saroor Nagar   | Qualified for Level -2 |
| 7     | RGO-0588 | P-karthik Sai                       | Boduppal       | Qualified for Level -2 |
| 7     | RGO-0874 | Mikail Mohammad Amaan               | Nacharam       | Qualified for Level -2 |
| 7     | RGO-0408 | Kusumanchi Bharadwaj                | Bachupally     | Qualified for Level -2 |
| 7     | RGO-1977 | MRIDANSH REDDY                      | Aerocity       | Qualified for Level -2 |
| 7     | RGO-1859 | Varshith                            | Sagar Road     | Qualified for Level -2 |
| 7     | RGO-1768 | MEDISETTY SAANVI NIDHI              | Thumukunta     | Qualified for Level -2 |
| 8     | RGO-0818 | AVANTIKA SHARMA                     | Bowenpally     | Qualified for Level -2 |
| 8     | RGO-0835 | RAGHAVENDRA SINGH                   | Bowenpally     | Qualified for Level -2 |
| 8     | RGO-1743 | AGNIHOTRA SUPREETH DATTA            | Saroor Nagar   | Qualified for Level -2 |
| 8     | RGO-1751 | LAKSHMI PRANAVI DARAM               | Saroor Nagar   | Qualified for Level -2 |
| 8     | RGO-1740 | P TARINI SHYAM                      | Saroor Nagar   | Qualified for Level -2 |
| 8     | RGO-1036 | AGNISH MUKHERJEE                    | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1376 | Ujwal                               | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1395 | Shashvat Pathak                     | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1032 | PRANAV R NAIR                       | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1744 | SAI AADITYA DEVARASETTY             | Saroor Nagar   | Qualified for Level -2 |
| 8     | RGO-1757 | KOTAGIRI ARJUN                      | Saroor Nagar   | Qualified for Level -2 |
| 8     | RGO-1025 | URVAKSH                             | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1005 | G. SHANMUKHA AKSHATH                | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1363 | D. Mahith Reddy                     | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1753 | MANDADI MANASWINI REDDY             | Saroor Nagar   | Qualified for Level -2 |
| 8     | RGO-1021 | T ARNAV                             | Nacharam       | Qualified for Level -2 |
| 8     | RGO-0811 | AAYAN KUMAR                         | Bowenpally     | Qualified for Level -2 |
| 8     | RGO-1368 | prateek yadav                       | Nadergul       | Qualified for Level -2 |
| 8     | RGO-0372 | BADDAM AASHRITH REDDY               | Alwal          | Qualified for Level -2 |
| 8     | RGO-1306 | Srikrishna                          | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1024 | ANAGHA MAITRI                       | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1367 | Mayank                              | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1371 | Arjun Krithik                       | Nadergul       | Qualified for Level -2 |
| 8     | RGO-0161 | UDITH VEMA                          | Avis           | Qualified for Level -2 |
| 8     | RGO-0081 | Aryahi Padhan                       | Mahendra Hills | Qualified for Level -2 |
| 8     | RGO-1364 | G. Ritayin Reddy                    | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1070 | Gadapa Shreyas                      | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1004 | JISHNU MIHIR                        | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1742 | ORUGANTI SRI SKANDA SAMANVITHA      | Saroor Nagar   | Qualified for Level -2 |
| 8     | RGO-2049 | Aarush Meher                        | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1372 | Aanya                               | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1840 | MOHAMMAD FAIZUL HAQ                 | Tirumalagiri   | Qualified for Level -2 |
| 8     | RGO-1031 | TRINAY SINGH KSHATHRI               | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1332 | Sanvika.V                           | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1050 | MONISH GADDAMEEDI                   | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1668 | PENUGUDURU CHANDRAHASS              | Pocharam       | Qualified for Level -2 |
| 8     | RGO-1339 | Adhrit Tiwari                       | Nadergul       | Qualified for Level -2 |
| 8     | RGO-0373 | MUGALA AKSHAY REDDY                 | Alwal          | Qualified for Level -2 |
| 8     | RGO-0415 | SRAVANA DRUTHI JADA                 | Bachupally     | Qualified for Level -2 |
| 8     | RGO-1521 | Aadvik konduri                      | Gandipet       | Qualified for Level -2 |
| 8     | RGO-1011 | ADITYA KASHYAP                      | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1353 | Aredla Saanvi Reddy                 | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1516 | Jasmita Ravindar Varakala           | Gandipet       | Qualified for Level -2 |
| 8     | RGO-0413 | P.Sarvanan Sarath Chandra           | Bachupally     | Qualified for Level -2 |
| 8     | RGO-1037 | EKANSH KUMAR                        | Nacharam       | Qualified for Level -2 |
| 8     | RGO-0680 | N.Preetham                          | Boduppal       | Qualified for Level -2 |
| 8     | RGO-1022 | KRITTIKA                            | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1006 | I. PRATHYUSH KUMAR                  | Nacharam       | Qualified for Level -2 |
| 8     | RGO-0168 | KAUSHAL PRAKASH BUDARPU             | Avis           | Qualified for Level -2 |
| 8     | RGO-1746 | P DHEERAJ REDDY                     | Saroor Nagar   | Qualified for Level -2 |
| 8     | RGO-1524 | Darsh Arinjay                       | Gandipet       | Qualified for Level -2 |
| 8     | RGO-1518 | A. Ashwin                           | Gandipet       | Qualified for Level -2 |
| 8     | RGO-1815 | DEEPA.M                             | Tirumalagiri   | Qualified for Level -2 |
| 8     | RGO-0375 | MANKALA LAKSHMI NARASIMHA GIRINDHRA | Alwal          | Qualified for Level -2 |
| 8     | RGO-0813 | TANUSH LALWANI                      | Bowenpally     | Qualified for Level -2 |
| 8     | RGO-1325 | Gada Varnika                        | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1331 | Ekshitha                            | Nadergul       | Qualified for Level -2 |
| 8     | RGO-0821 | ANVITHA                             | Bowenpally     | Qualified for Level -2 |
| 8     | RGO-1541 | Rithul polysetty                    | Gandipet       | Qualified for Level -2 |
| 8     | RGO-1996 | LAKSHYADEEP                         | Aerocity       | Qualified for Level -2 |
| 8     | RGO-0817 | PRITHISH                            | Bowenpally     | Qualified for Level -2 |
| 8     | RGO-1537 | Aditya Bhargav                      | Gandipet       | Qualified for Level -2 |
| 8     | RGO-1333 | Aarav Aggarwal                      | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1747 | GURRAM AMAN                         | Saroor Nagar   | Qualified for Level -2 |
| 8     | RGO-1396 | Sadiq                               | Nadergul       | Qualified for Level -2 |
| 8     | RGO-0826 | KRIVI REDDY                         | Bowenpally     | Qualified for Level -2 |
| 8     | RGO-1750 | MANAN BHANDARI                      | Saroor Nagar   | Qualified for Level -2 |
| 8     | RGO-0676 | P.Chaitra vardhan                   | Boduppal       | Qualified for Level -2 |
| 8     | RGO-1545 | Anish Medam                         | Gandipet       | Qualified for Level -2 |
| 8     | RGO-1041 | Aniket kalakuntla                   | Nacharam       | Qualified for Level -2 |
| 8     | RGO-2004 | SAMVIT                              | Aerocity       | Qualified for Level -2 |
| 8     | RGO-1755 | ROHAN REDDY BOLLA                   | Saroor Nagar   | Qualified for Level -2 |
| 8     | RGO-0681 | B.Aarush Reddy                      | Boduppal       | Qualified for Level -2 |
| 8     | RGO-2009 | L RITHVIK                           | Aerocity       | Qualified for Level -2 |
| 8     | RGO-1334 | Bheeshma                            | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1304 | Sathvik                             | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1046 | Priyansh dandge                     | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1316 | Aarnavi Saha                        | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1346 | Yasovardhan                         | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1016 | DEETHYA BATLA                       | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1310 | B Shravan Kumar Reddy               | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1028 | Saatviik Monga                      | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1034 | KALLE SAKETH RAM                    | Nacharam       | Qualified for Level -2 |
| 8     | RGO-0822 | AAYUSH PAUL                         | Bowenpally     | Qualified for Level -2 |
| 8     | RGO-1362 | K.. Deekshith Reddy                 | Nadergul       | Qualified for Level -2 |
| 8     | RGO-1068 | Bhuvi                               | Nacharam       | Qualified for Level -2 |
| 8     | RGO-0672 | D.Shiva vardhini                    | Boduppal       | Qualified for Level -2 |
| 8     | RGO-0084 | Taran Adarsh Reddy                  | Mahendra Hills | Qualified for Level -2 |
| 8     | RGO-0360 | Davidi Ashvik Reddy                 | Alwal          | Qualified for Level -2 |
| 8     | RGO-0330 | GAJULA AKHIRA NANDAN                | Alwal          | Qualified for Level -2 |
| 8     | RGO-2048 | KUSHAL PARKIPANDLA                  | Nacharam       | Qualified for Level -2 |
| 8     | RGO-0367 | Harshith Kanna                      | Alwal          | Qualified for Level -2 |
| 8     | RGO-0085 | Aarnav                              | Mahendra Hills | Qualified for Level -2 |
| 8     | RGO-1039 | Yeluguri Jashwanth Reddy            | Nacharam       | Qualified for Level -2 |
| 8     | RGO-1057 | Shakkari venkata sai                | Nacharam       | Qualified for Level -2 |
| 8     | RGO-2005 | MARWA                               | Aerocity       | Qualified for Level -2 |
| 8     | RGO-1312 | Saharsh Reddy                       | Nadergul       | Qualified for Level -2 |
| 8     | RGO-0316 | GATTU ADRIJA                        | Alwal          | Qualified for Level -2 |
| 8     | RGO-0358 | Sai Pragnay                         | Alwal          | Qualified for Level -2 |
| 8     | RGO-0370 | B ruthvik Reddy                     | Alwal          | Qualified for Level -2 |
| 8     | RGO-0028 | bharath                             | Keesara        | Qualified for Level -2 |
| 8     | RGO-1777 | ERRI DEEKSHITHA REDDY               | Thumukunta     | Qualified for Level -2 |
| 8     | RGO-1863 | Kruthik Dutta                       | Sagar Road     | Qualified for Level -2 |
`;

export default table;
