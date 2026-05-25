<?php
$folderPath = '../image/pmksy/Aizawl';

if (is_dir($folderPath)) {
    echo "The folder exists.";
} else {
    echo "The folder does not exist.";
}

if (is_dir($folderPath)) {
    if (is_readable($folderPath) && is_writable($folderPath)) {
        echo "The folder is both readable and writable.";
    }
}
